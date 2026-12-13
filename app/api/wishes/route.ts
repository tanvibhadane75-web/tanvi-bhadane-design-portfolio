import { NextResponse } from 'next/server';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const wishFields = 'id, visitor_name, destination, message, created_at';

type WishPayload = {
  name?: unknown;
  destination?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
};

type WishRow = {
  id: string;
  visitor_name: string | null;
  destination: string;
  message: string | null;
  created_at: string;
};

function cleanEnv(value: string | undefined): string {
  return (value || '').trim().replace(/^["']|["']$/g, '').trim();
}

type SupabaseErrorLike = { code?: string; message?: string; details?: string } | null;

function classifySupabaseError(error: SupabaseErrorLike): string {
  const code = error?.code || '';
  const raw = `${error?.message || ''} ${error?.details || ''}`.toLowerCase();
  if (code === '42P01' || code === 'PGRST205' || raw.includes('could not find the table')) return 'table_missing';
  if (code === '42501' || raw.includes('row-level security') || raw.includes('permission denied')) return 'rls_denied';
  if (raw.includes('invalid api key') || raw.includes('jwt') || code === 'PGRST301') return 'invalid_api_key';
  if (raw.includes('enotfound')) return 'supabase_dns_not_found_or_paused';
  if (raw.includes('econnrefused')) return 'supabase_connection_refused';
  if (raw.includes('timed out') || raw.includes('etimedout')) return 'supabase_timed_out';
  if (raw.includes('fetch failed')) return 'supabase_unreachable_or_paused';
  return code || 'unknown_db_error';
}

function getSupabaseClients(): SupabaseClient[] {
  const urls = [cleanEnv(process.env.SUPABASE_URL), cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL)].filter(
    (url, index, list) => url.startsWith('http') && list.indexOf(url) === index,
  );

  const keys = [
    cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY),
    cleanEnv(process.env.SUPABASE_ANON_KEY),
    cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  ].filter((key, index, list) => key.length > 0 && list.indexOf(key) === index);

  const clients: SupabaseClient[] = [];
  for (const url of urls) {
    for (const key of keys) {
      clients.push(
        createClient(url, key, {
          auth: { persistSession: false, autoRefreshToken: false },
        }),
      );
    }
  }
  return clients;
}

const unavailable = () =>
  NextResponse.json(
    { error: 'The wish jar is resting for a little while. Please try again soon.' },
    { status: 503 },
  );

function textValue(value: unknown): string {
  return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim() : '';
}

function toWish(row: WishRow) {
  return {
    id: row.id,
    name: row.visitor_name ?? '',
    destination: row.destination,
    message: row.message ?? '',
    createdAt: row.created_at,
  };
}

export async function GET() {
  const clients = getSupabaseClients();
  if (clients.length === 0) {
    return NextResponse.json({ wishes: [] }, { headers: { 'Cache-Control': 'no-store' } });
  }

  let lastError: { code?: string; message?: string } | null = null;

  for (const supabase of clients) {
    const { data, error } = await supabase
      .from('dream_wishes')
      .select(wishFields)
      .order('created_at', { ascending: false });

    if (!error && data) {
      return NextResponse.json(
        { wishes: (data as WishRow[]).map(toWish) },
        { headers: { 'Cache-Control': 'no-store' } },
      );
    }

    lastError = error;
    console.error('dream wishes read failed', error?.code, error?.message);
  }

  return NextResponse.json(
    {
      error: 'The someday notes could not be loaded right now.',
      code: lastError?.code || null,
      reason: classifySupabaseError(lastError),
    },
    { status: 500, headers: { 'Cache-Control': 'no-store' } },
  );
}

export async function POST(request: Request) {
  let payload: WishPayload;

  try {
    payload = (await request.json()) as WishPayload;
  } catch {
    return NextResponse.json({ error: 'Please try again with a valid wish.' }, { status: 400 });
  }

  const name = textValue(payload.name);
  const destination = textValue(payload.destination);
  const message = textValue(payload.message);
  const website = textValue(payload.website);
  const startedAt = typeof payload.startedAt === 'number' && Number.isFinite(payload.startedAt) ? payload.startedAt : 0;
  const elapsed = startedAt > 0 ? Date.now() - startedAt : -1;

  if (website || (startedAt > 0 && (elapsed < 250 || elapsed < 0))) {
    return NextResponse.json({ error: 'Please take a moment and try again.' }, { status: 400 });
  }

  if (destination.length < 2) {
    return NextResponse.json(
      { error: 'Please share a dream destination (at least 2 characters).' },
      { status: 400 },
    );
  }

  if (destination.length > 120 || name.length > 60 || message.length > 240) {
    return NextResponse.json({ error: 'Please keep your wish within the suggested lengths.' }, { status: 400 });
  }

  const clients = getSupabaseClients();
  if (clients.length === 0) return unavailable();

  let lastError: { code?: string; message?: string } | null = null;

  for (const supabase of clients) {
    const insertRow = {
      visitor_name: name || null,
      destination,
      message: message || null,
    };

    const { data, error } = await supabase
      .from('dream_wishes')
      .insert(insertRow)
      .select(wishFields)
      .maybeSingle();

    if (!error && data) {
      return NextResponse.json({ wish: toWish(data as WishRow) }, { status: 201 });
    }

    if (error?.code === '23505') {
      return NextResponse.json(
        { error: 'That destination is already tucked inside the jar!' },
        { status: 409 },
      );
    }

    // If RLS permits anonymous INSERT without SELECT RETURNING, insert cleanly and return normalized note
    if (error?.code === '42501' || (!error && !data)) {
      const bareInsert = await supabase.from('dream_wishes').insert(insertRow);
      if (!bareInsert.error) {
        return NextResponse.json(
          {
            wish: {
              id: crypto.randomUUID(),
              name,
              destination,
              message,
              createdAt: new Date().toISOString(),
            },
          },
          { status: 201 },
        );
      }
      lastError = bareInsert.error;
      console.error('dream wish bare insert failed', bareInsert.error.code, bareInsert.error.message);
      continue;
    }

    lastError = error;
    console.error('dream wish submission failed', error?.code, error?.message);
  }

  return NextResponse.json(
    {
      error: 'Your wish could not be tucked into the jar right now. Please try again in a moment.',
      code: lastError?.code || null,
      reason: classifySupabaseError(lastError),
    },
    { status: 500 },
  );
}
