// Add, remove or replace photographs here. Images live in /public/portfolio/journal.
// Positions are percentages of the photo wall (top-left corner of each photo).

export type PhotoSize = 'large' | 'medium' | 'small' | 'wide';
export type PhotoAttachment = 'tape' | 'pin' | 'clip' | 'corners';
export type PhotoTone = 'peach' | 'sage' | 'butter' | 'rose' | 'blue' | 'lavender' | 'cream';

export type WallPhoto = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  label?: { text: string; tone: PhotoTone };
  size: PhotoSize;
  aspect: 'portrait' | 'square' | 'landscape';
  attachment: PhotoAttachment;
  accent: PhotoTone;
  torn?: boolean;
  rotation: number;
  desktop: { x: number; y: number };
  mobile: { x: number; y: number };
};

export const wallPhotos: WallPhoto[] = [
  {
    id: 'passing-out-ceremony',
    src: '/portfolio/journal/passing-out-ceremony.jpeg',
    alt: 'Tanvi in a cream saree and orange stole, holding a certificate and a small bouquet at the passing out ceremony',
    caption: 'One chapter completed.',
    size: 'large',
    aspect: 'portrait',
    attachment: 'tape',
    accent: 'rose',
    rotation: -4,
    desktop: { x: 2, y: 1 },
    mobile: { x: 2, y: 0 },
  },
  {
    id: 'viit-campus',
    src: '/portfolio/journal/viit-campus-plaque.jpeg',
    alt: 'Tanvi standing in front of the VIIT campus building, holding a framed certificate',
    caption: 'The days that shaped me.',
    size: 'medium',
    aspect: 'portrait',
    attachment: 'pin',
    accent: 'sage',
    rotation: 3,
    desktop: { x: 26, y: 1 },
    mobile: { x: 52, y: 0 },
  },
  {
    id: 'cloud-community-day',
    src: '/portfolio/journal/cloud-community-day-2024.jpeg',
    alt: 'Tanvi standing inside the Cloud Community Day Pune 2024 photo frame',
    caption: 'Always learning something new.',
    size: 'large',
    aspect: 'portrait',
    attachment: 'clip',
    accent: 'blue',
    rotation: 2,
    desktop: { x: 47, y: 1 },
    mobile: { x: 2, y: 22 },
  },
  {
    id: 'industry-summit',
    src: '/portfolio/journal/regional-industry-summit-2024.jpeg',
    alt: 'Tanvi standing in front of the Regional Industry Summit 2024 sponsor backdrop',
    label: { text: 'Industry Summit 2024', tone: 'butter' },
    size: 'medium',
    aspect: 'portrait',
    attachment: 'corners',
    accent: 'butter',
    rotation: -2,
    desktop: { x: 71, y: 1 },
    mobile: { x: 52, y: 22 },
  },
  {
    id: 'event-lobby',
    src: '/portfolio/journal/event-lobby-selfie.jpeg',
    alt: 'Tanvi taking a mirror selfie in a hotel lobby with an event badge around her neck',
    caption: 'A little design inspiration.',
    size: 'small',
    aspect: 'portrait',
    attachment: 'tape',
    accent: 'lavender',
    rotation: 4,
    desktop: { x: 2, y: 50 },
    mobile: { x: 60, y: 44 },
  },
  {
    id: 'hands-on-cheeks',
    src: '/portfolio/journal/hands-on-cheeks.jpeg',
    alt: 'Tanvi resting her chin on her hands with her eyes closed, smiling',
    caption: 'Just being me.',
    size: 'wide',
    aspect: 'landscape',
    attachment: 'tape',
    accent: 'peach',
    rotation: 2,
    desktop: { x: 22, y: 52 },
    mobile: { x: 2, y: 44 },
  },
  {
    id: 'garden-bench',
    src: '/portfolio/journal/garden-bench.jpeg',
    alt: 'Tanvi sitting on a black bench in a green garden with a hill behind her',
    size: 'medium',
    aspect: 'portrait',
    attachment: 'pin',
    accent: 'sage',
    rotation: -3,
    desktop: { x: 52, y: 52 },
    mobile: { x: 2, y: 66 },
  },
  {
    id: 'pink-saree-palms',
    src: '/portfolio/journal/pink-saree-palms.jpeg',
    alt: 'Tanvi in a pink saree standing in front of palm trees and a green hedge',
    size: 'large',
    aspect: 'portrait',
    attachment: 'clip',
    accent: 'blue',
    rotation: 3,
    desktop: { x: 75, y: 50 },
    mobile: { x: 50, y: 66 },
  },
];
