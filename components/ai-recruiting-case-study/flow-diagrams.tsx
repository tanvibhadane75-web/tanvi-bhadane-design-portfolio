'use client';

import { useId, useState, type KeyboardEvent } from 'react';

type FlowTabId = 'overall' | 'recruiter' | 'candidate';
type JourneyTone = 'neutral' | 'blue' | 'lavender';
type NodeEmphasis = 'normal' | 'start' | 'end';

type FlowStep = {
  lines: string[];
  emphasis?: NodeEmphasis;
  /** Desktop horizontal box width & x-coordinate for Overall view */
  overallX: number;
  overallWidth: number;
};

type ToneStyle = {
  fill: string;
  stroke: string;
  hoverStroke: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  arrow: string;
};

const tonePalette: Record<JourneyTone, ToneStyle> = {
  neutral: {
    fill: '#f8fafc',
    stroke: '#cbd5e1',
    hoverStroke: '#94a3b8',
    badgeBg: '#f8fafc',
    badgeBorder: '#cbd5e1',
    badgeText: '#334155',
    arrow: '#94a3b8',
  },
  blue: {
    fill: '#f5f9ff',
    stroke: '#bfdbfe',
    hoverStroke: '#60a5fa',
    badgeBg: '#eff6ff',
    badgeBorder: '#bfdbfe',
    badgeText: '#1d4ed8',
    arrow: '#60a5fa',
  },
  lavender: {
    fill: '#faf8ff',
    stroke: '#ddd6fe',
    hoverStroke: '#a78bfa',
    badgeBg: '#f5f3ff',
    badgeBorder: '#ddd6fe',
    badgeText: '#6d28d9',
    arrow: '#a78bfa',
  },
};

function getNodeColors(tone: JourneyTone, emphasis: NodeEmphasis = 'normal') {
  if (tone === 'blue') {
    if (emphasis === 'start') return { fill: '#eff6ff', stroke: '#93c5fd', strong: true };
    if (emphasis === 'end') return { fill: '#e0ecff', stroke: '#60a5fa', strong: true };
    return { fill: '#f5f9ff', stroke: '#bfdbfe', strong: false };
  }
  if (tone === 'lavender') {
    if (emphasis === 'start') return { fill: '#f3efff', stroke: '#c4b5fd', strong: true };
    if (emphasis === 'end') return { fill: '#ede9fe', stroke: '#a78bfa', strong: true };
    return { fill: '#faf8ff', stroke: '#ddd6fe', strong: false };
  }
  return { fill: '#f8fafc', stroke: '#cbd5e1', strong: true };
}

const recruiterSteps: FlowStep[] = [
  { lines: ['Start'], emphasis: 'start', overallX: 276, overallWidth: 112 },
  { lines: ['Recruiter', 'Dashboard'], overallX: 422, overallWidth: 164 },
  { lines: ['Create', 'Interview'], overallX: 620, overallWidth: 148 },
  { lines: ['All Interviews'], overallX: 802, overallWidth: 138 },
  { lines: ['Select', 'Interview'], overallX: 974, overallWidth: 148 },
  { lines: ['Interview Details &', 'AI Feedback'], emphasis: 'end', overallX: 1156, overallWidth: 228 },
];

const candidateSteps: FlowStep[] = [
  { lines: ['Start'], emphasis: 'start', overallX: 276, overallWidth: 112 },
  { lines: ['Interview', 'Instructions'], overallX: 438, overallWidth: 186 },
  { lines: ['Start Voice', 'Interview'], overallX: 674, overallWidth: 186 },
  { lines: ['Interact with', 'AI Interviewer'], overallX: 910, overallWidth: 216 },
  { lines: ['Interview', 'Completed'], emphasis: 'end', overallX: 1176, overallWidth: 208 },
];

const flowTabs: Array<{
  id: FlowTabId;
  num: string;
  label: string;
  summary: string;
  ariaLabel: string;
}> = [
  {
    id: 'overall',
    num: '01',
    label: 'Overall System Flow',
    summary:
      'System Entry Point branching into the Recruiter setup and review workflow (blue) and the Candidate voice interview journey (lavender).',
    ariaLabel: 'AI Recruiter Voice Agent UX Flowchart — Overall System Flow',
  },
  {
    id: 'recruiter',
    num: '02',
    label: 'Recruiter User Flow',
    summary:
      'Recruiter journey from Start through Recruiter Dashboard, Create Interview, All Interviews, Select Interview, and Interview Details & AI Feedback.',
    ariaLabel: 'AI Recruiter Voice Agent — Recruiter User Flow',
  },
  {
    id: 'candidate',
    num: '03',
    label: 'Candidate User Flow',
    summary:
      'Candidate journey from Start through Interview Instructions, Start Voice Interview, Interact with AI Interviewer, and Interview Completed.',
    ariaLabel: 'AI Recruiter Voice Agent — Candidate User Flow',
  },
];

function FlowNode({
  x,
  y,
  width,
  height,
  lines,
  tone,
  emphasis = 'normal',
  filterId,
  fontSize = 14,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  lines: string[];
  tone: JourneyTone;
  emphasis?: NodeEmphasis;
  filterId: string;
  fontSize?: number;
}) {
  const { fill, stroke, strong } = getNodeColors(tone, emphasis);
  const hoverStroke = tonePalette[tone].hoverStroke;
  const centerX = x + width / 2;
  const lineHeight = fontSize + 6;
  const startY =
    lines.length === 1
      ? y + height / 2 + fontSize * 0.35
      : y + height / 2 - ((lines.length - 1) * lineHeight) / 2 + fontSize * 0.35;

  return (
    <g filter={`url(#${filterId})`} className="group cursor-default">
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={14}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.5}
        style={{ transition: 'stroke 160ms ease' }}
        className="group-hover:stroke-2 motion-reduce:transition-none"
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={14}
        fill="transparent"
        stroke={hoverStroke}
        strokeWidth={1.75}
        className="opacity-0 transition-opacity duration-150 group-hover:opacity-100 motion-reduce:transition-none"
      />
      {lines.map((line, idx) => (
        <text
          key={line}
          x={centerX}
          y={startY + idx * lineHeight}
          textAnchor="middle"
          fill="#0f172a"
          fontSize={fontSize}
          fontWeight={strong ? 600 : 500}
          className="select-text"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function JourneyBadge({
  x,
  y,
  width,
  label,
  tone,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
  tone: Exclude<JourneyTone, 'neutral'>;
}) {
  const palette = tonePalette[tone];
  return (
    <g>
      <rect x={x} y={y} width={width} height={26} rx={13} fill={palette.badgeBg} stroke={palette.badgeBorder} strokeWidth={1} />
      <text
        x={x + width / 2}
        y={y + 17}
        textAnchor="middle"
        fill={palette.badgeText}
        fontSize={11}
        fontWeight={700}
        letterSpacing="0.08em"
        className="select-text"
      >
        {label}
      </text>
    </g>
  );
}

function DiagramHeader({
  title,
  subtitle,
  width,
  titleSize = 22,
  subtitleSize = 13,
  padX = 56,
}: {
  title: string;
  subtitle: string;
  width: number;
  titleSize?: number;
  subtitleSize?: number;
  padX?: number;
}) {
  return (
    <g>
      <text x={padX} y={56} fill="#0f172a" fontSize={titleSize} fontWeight={600} letterSpacing="-0.02em" className="select-text">
        {title}
      </text>
      <text x={padX} y={80} fill="#64748b" fontSize={subtitleSize} fontWeight={500} letterSpacing="0.01em" className="select-text">
        {subtitle}
      </text>
      <line x1={padX} y1={104} x2={width - padX} y2={104} stroke="#f1f5f9" strokeWidth={1.5} />
    </g>
  );
}

function FlowSvgDefs({
  arrowBlueId,
  arrowLavenderId,
  shadowId,
}: {
  arrowBlueId: string;
  arrowLavenderId: string;
  shadowId: string;
}) {
  return (
    <defs>
      <marker id={arrowBlueId} viewBox="0 0 10 10" refX={8.5} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#60a5fa" />
      </marker>
      <marker id={arrowLavenderId} viewBox="0 0 10 10" refX={8.5} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#a78bfa" />
      </marker>
      <filter id={shadowId} x="-8%" y="-12%" width="116%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.04" />
      </filter>
    </defs>
  );
}

function DesktopHorizontalDiagram({
  tab,
  ariaLabel,
  arrowBlueId,
  arrowLavenderId,
  shadowId,
}: {
  tab: FlowTabId;
  ariaLabel: string;
  arrowBlueId: string;
  arrowLavenderId: string;
  shadowId: string;
}) {
  if (tab === 'overall') {
    return (
      <svg
        viewBox="0 0 1440 576"
        className="block h-auto w-full font-sans"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={ariaLabel}
      >
        <FlowSvgDefs arrowBlueId={arrowBlueId} arrowLavenderId={arrowLavenderId} shadowId={shadowId} />
        <rect x={0} y={0} width={1440} height={576} fill="#ffffff" />

        <DiagramHeader title="AI Recruiter Voice Agent" subtitle="UX Flowchart — Recruiter & Candidate Journeys" width={1440} />

        {/* Branching Connectors from System Entry Point */}
        <path
          d="M 204 349 C 240 349, 236 234, 272 234"
          fill="none"
          stroke="#60a5fa"
          strokeWidth={2}
          markerEnd={`url(#${arrowBlueId})`}
        />
        <path
          d="M 204 349 C 240 349, 236 464, 272 464"
          fill="none"
          stroke="#a78bfa"
          strokeWidth={2}
          markerEnd={`url(#${arrowLavenderId})`}
        />

        {/* Overall System Entry Point */}
        <FlowNode x={56} y={307} width={148} height={84} lines={['System Entry', 'Point']} tone="neutral" emphasis="start" filterId={shadowId} />

        {/* RECRUITER JOURNEY (Soft Blue) */}
        <JourneyBadge x={276} y={148} width={98} label="RECRUITER" tone="blue" />
        {recruiterSteps.slice(0, -1).map((step, idx) => {
          const next = recruiterSteps[idx + 1];
          return (
            <line
              key={`r-arrow-${step.lines.join('-')}`}
              x1={step.overallX + step.overallWidth}
              y1={234}
              x2={next.overallX - 4}
              y2={234}
              stroke="#60a5fa"
              strokeWidth={2}
              markerEnd={`url(#${arrowBlueId})`}
            />
          );
        })}
        {recruiterSteps.map((step) => (
          <FlowNode
            key={`r-node-${step.lines.join('-')}`}
            x={step.overallX}
            y={192}
            width={step.overallWidth}
            height={84}
            lines={step.lines}
            tone="blue"
            emphasis={step.emphasis}
            filterId={shadowId}
          />
        ))}

        {/* CANDIDATE JOURNEY (Soft Lavender) */}
        <JourneyBadge x={276} y={378} width={102} label="CANDIDATE" tone="lavender" />
        {candidateSteps.slice(0, -1).map((step, idx) => {
          const next = candidateSteps[idx + 1];
          return (
            <line
              key={`c-arrow-${step.lines.join('-')}`}
              x1={step.overallX + step.overallWidth}
              y1={464}
              x2={next.overallX - 4}
              y2={464}
              stroke="#a78bfa"
              strokeWidth={2}
              markerEnd={`url(#${arrowLavenderId})`}
            />
          );
        })}
        {candidateSteps.map((step) => (
          <FlowNode
            key={`c-node-${step.lines.join('-')}`}
            x={step.overallX}
            y={422}
            width={step.overallWidth}
            height={84}
            lines={step.lines}
            tone="lavender"
            emphasis={step.emphasis}
            filterId={shadowId}
          />
        ))}
      </svg>
    );
  }

  const isRecruiter = tab === 'recruiter';
  const steps = isRecruiter ? recruiterSteps : candidateSteps;
  const tone: Exclude<JourneyTone, 'neutral'> = isRecruiter ? 'blue' : 'lavender';
  const arrowId = isRecruiter ? arrowBlueId : arrowLavenderId;
  const arrowColor = tonePalette[tone].arrow;
  const offsetLeft = 220; // Shift left cleanly when System Entry Point is omitted on single-role tabs
  const viewWidth = 1220;
  const viewHeight = 312;

  return (
    <svg
      viewBox={`0 0 ${viewWidth} ${viewHeight}`}
      className="block h-auto w-full font-sans"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={ariaLabel}
    >
      <FlowSvgDefs arrowBlueId={arrowBlueId} arrowLavenderId={arrowLavenderId} shadowId={shadowId} />
      <rect x={0} y={0} width={viewWidth} height={viewHeight} fill="#ffffff" />

      <DiagramHeader
        title={isRecruiter ? 'Recruiter User Flow' : 'Candidate User Flow'}
        subtitle={
          isRecruiter
            ? 'AI Recruiter Voice Agent — Interview Setup & AI Feedback Review'
            : 'AI Recruiter Voice Agent — Voice Screening Experience'
        }
        width={viewWidth}
      />

      <JourneyBadge x={56} y={132} width={isRecruiter ? 98 : 102} label={isRecruiter ? 'RECRUITER' : 'CANDIDATE'} tone={tone} />

      {steps.slice(0, -1).map((step, idx) => {
        const next = steps[idx + 1];
        const x1 = step.overallX - offsetLeft + step.overallWidth;
        const x2 = next.overallX - offsetLeft - 4;
        return (
          <line
            key={`single-arrow-${step.lines.join('-')}`}
            x1={x1}
            y1={218}
            x2={x2}
            y2={218}
            stroke={arrowColor}
            strokeWidth={2}
            markerEnd={`url(#${arrowId})`}
          />
        );
      })}

      {steps.map((step) => (
        <FlowNode
          key={`single-node-${step.lines.join('-')}`}
          x={step.overallX - offsetLeft}
          y={176}
          width={step.overallWidth}
          height={84}
          lines={step.lines}
          tone={tone}
          emphasis={step.emphasis}
          filterId={shadowId}
        />
      ))}
    </svg>
  );
}

function MobileVerticalDiagram({
  tab,
  ariaLabel,
  arrowBlueId,
  arrowLavenderId,
  shadowId,
}: {
  tab: FlowTabId;
  ariaLabel: string;
  arrowBlueId: string;
  arrowLavenderId: string;
  shadowId: string;
}) {
  const width = 360;
  const nodeW = 264;
  const nodeH = 56;
  const stepGap = 22;

  if (tab === 'overall') {
    const branchX = 24;
    const nodeX = 64;
    const entryY = 110;
    const entryH = 62;
    const recruiterStartY = 236;
    const candidateBadgeY = recruiterStartY + recruiterSteps.length * (nodeH + stepGap) + 18;
    const candidateStartY = candidateBadgeY + 40;
    const height = candidateStartY + candidateSteps.length * (nodeH + stepGap) + 18;
    const recruiterFirstMidY = recruiterStartY + nodeH / 2;
    const candidateFirstMidY = candidateStartY + nodeH / 2;

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block h-auto w-full font-sans"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={ariaLabel}
      >
        <FlowSvgDefs arrowBlueId={arrowBlueId} arrowLavenderId={arrowLavenderId} shadowId={shadowId} />
        <rect x={0} y={0} width={width} height={height} fill="#ffffff" />

        <DiagramHeader
          title="AI Recruiter Voice Agent"
          subtitle="UX Flowchart — Recruiter & Candidate Journeys"
          width={width}
          titleSize={18}
          subtitleSize={12}
          padX={24}
        />

        {/* Branching Connectors from System Entry Point on vertical rail */}
        <path
          d={`M ${nodeX} ${entryY + entryH / 2} C ${branchX + 10} ${entryY + entryH / 2}, ${branchX} ${recruiterFirstMidY - 24}, ${branchX} ${recruiterFirstMidY} L ${nodeX - 4} ${recruiterFirstMidY}`}
          fill="none"
          stroke="#60a5fa"
          strokeWidth={2}
          markerEnd={`url(#${arrowBlueId})`}
        />
        <path
          d={`M ${nodeX} ${entryY + entryH / 2 + 12} C ${branchX - 4} ${entryY + entryH / 2 + 28}, ${branchX} ${candidateFirstMidY - 40}, ${branchX} ${candidateFirstMidY} L ${nodeX - 4} ${candidateFirstMidY}`}
          fill="none"
          stroke="#a78bfa"
          strokeWidth={2}
          markerEnd={`url(#${arrowLavenderId})`}
        />

        <FlowNode
          x={nodeX}
          y={entryY}
          width={nodeW}
          height={entryH}
          lines={['System Entry Point']}
          tone="neutral"
          emphasis="start"
          filterId={shadowId}
          fontSize={14}
        />

        <JourneyBadge x={nodeX} y={recruiterStartY - 38} width={98} label="RECRUITER" tone="blue" />
        {recruiterSteps.map((step, idx) => {
          const y = recruiterStartY + idx * (nodeH + stepGap);
          return (
            <g key={`m-r-${step.lines.join('-')}`}>
              {idx < recruiterSteps.length - 1 ? (
                <line
                  x1={nodeX + nodeW / 2}
                  y1={y + nodeH}
                  x2={nodeX + nodeW / 2}
                  y2={y + nodeH + stepGap - 4}
                  stroke="#60a5fa"
                  strokeWidth={2}
                  markerEnd={`url(#${arrowBlueId})`}
                />
              ) : null}
              <FlowNode
                x={nodeX}
                y={y}
                width={nodeW}
                height={nodeH}
                lines={[step.lines.join(' ')]}
                tone="blue"
                emphasis={step.emphasis}
                filterId={shadowId}
                fontSize={13.5}
              />
            </g>
          );
        })}

        <JourneyBadge x={nodeX} y={candidateBadgeY} width={102} label="CANDIDATE" tone="lavender" />
        {candidateSteps.map((step, idx) => {
          const y = candidateStartY + idx * (nodeH + stepGap);
          return (
            <g key={`m-c-${step.lines.join('-')}`}>
              {idx < candidateSteps.length - 1 ? (
                <line
                  x1={nodeX + nodeW / 2}
                  y1={y + nodeH}
                  x2={nodeX + nodeW / 2}
                  y2={y + nodeH + stepGap - 4}
                  stroke="#a78bfa"
                  strokeWidth={2}
                  markerEnd={`url(#${arrowLavenderId})`}
                />
              ) : null}
              <FlowNode
                x={nodeX}
                y={y}
                width={nodeW}
                height={nodeH}
                lines={[step.lines.join(' ')]}
                tone="lavender"
                emphasis={step.emphasis}
                filterId={shadowId}
                fontSize={13.5}
              />
            </g>
          );
        })}
      </svg>
    );
  }

  const isRecruiter = tab === 'recruiter';
  const steps = isRecruiter ? recruiterSteps : candidateSteps;
  const tone: Exclude<JourneyTone, 'neutral'> = isRecruiter ? 'blue' : 'lavender';
  const arrowId = isRecruiter ? arrowBlueId : arrowLavenderId;
  const arrowColor = tonePalette[tone].arrow;
  const nodeX = 24;
  const singleNodeW = 312;
  const startY = 166;
  const height = startY + steps.length * (nodeH + stepGap) + 12;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block h-auto w-full font-sans"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={ariaLabel}
    >
      <FlowSvgDefs arrowBlueId={arrowBlueId} arrowLavenderId={arrowLavenderId} shadowId={shadowId} />
      <rect x={0} y={0} width={width} height={height} fill="#ffffff" />

      <DiagramHeader
        title={isRecruiter ? 'Recruiter User Flow' : 'Candidate User Flow'}
        subtitle={
          isRecruiter
            ? 'Interview Setup & AI Feedback Review'
            : 'Voice Screening Experience'
        }
        width={width}
        titleSize={18}
        subtitleSize={12}
        padX={24}
      />

      <JourneyBadge x={24} y={122} width={isRecruiter ? 98 : 102} label={isRecruiter ? 'RECRUITER' : 'CANDIDATE'} tone={tone} />

      {steps.map((step, idx) => {
        const y = startY + idx * (nodeH + stepGap);
        return (
          <g key={`m-s-${step.lines.join('-')}`}>
            {idx < steps.length - 1 ? (
              <line
                x1={nodeX + singleNodeW / 2}
                y1={y + nodeH}
                x2={nodeX + singleNodeW / 2}
                y2={y + nodeH + stepGap - 4}
                stroke={arrowColor}
                strokeWidth={2}
                markerEnd={`url(#${arrowId})`}
              />
            ) : null}
            <FlowNode
              x={nodeX}
              y={y}
              width={singleNodeW}
              height={nodeH}
              lines={[step.lines.join(' ')]}
              tone={tone}
              emphasis={step.emphasis}
              filterId={shadowId}
              fontSize={14}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function SystemUserFlowsDiagram() {
  const [activeTab, setActiveTab] = useState<FlowTabId>('overall');
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const desktopArrowBlueId = `arrow-blue-d-${uid}`;
  const desktopArrowLavenderId = `arrow-lavender-d-${uid}`;
  const desktopShadowId = `card-shadow-d-${uid}`;
  const mobileArrowBlueId = `arrow-blue-m-${uid}`;
  const mobileArrowLavenderId = `arrow-lavender-m-${uid}`;
  const mobileShadowId = `card-shadow-m-${uid}`;

  const currentTab = flowTabs.find((tab) => tab.id === activeTab) ?? flowTabs[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex = event.key === 'ArrowRight' ? (index + 1) % flowTabs.length : (index - 1 + flowTabs.length) % flowTabs.length;
    const nextTab = flowTabs[nextIndex];
    setActiveTab(nextTab.id);
    const nextEl = document.getElementById(`flow-tab-${nextTab.id}-${uid}`);
    nextEl?.focus();
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="System and user flow views" className="flex flex-wrap gap-2">
          {flowTabs.map((tab, index) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                id={`flow-tab-${tab.id}-${uid}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`flow-panel-${uid}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`inline-flex min-h-11 items-center gap-2 border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E] ${
                  isSelected
                    ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                    : 'border-white/15 bg-[#221d19] text-[#e6c7a8] hover:border-[#E9D18E] hover:text-[#E9D18E]'
                }`}
              >
                <span className={`font-hand text-base ${isSelected ? '!text-[#5b4639]' : 'text-[#E9D18E]'}`}>{tab.num}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-xs text-[#d5cec5]" aria-hidden="true">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full border border-[#60a5fa] bg-[#eff6ff]" />
            Recruiter (Blue)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full border border-[#a78bfa] bg-[#f5f3ff]" />
            Candidate (Lavender)
          </span>
        </div>
      </div>

      <div
        id={`flow-panel-${uid}`}
        role="tabpanel"
        aria-labelledby={`flow-tab-${currentTab.id}-${uid}`}
        className="flex min-w-0 flex-col gap-3"
      >
        <p className="max-w-3xl text-sm leading-relaxed text-[#d5cec5]">{currentTab.summary}</p>

        <figure className="w-full min-w-0 overflow-hidden rounded-lg border border-[#d7cabc] bg-white shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)]">
          <div className="hidden md:block">
            <DesktopHorizontalDiagram
              tab={activeTab}
              ariaLabel={currentTab.ariaLabel}
              arrowBlueId={desktopArrowBlueId}
              arrowLavenderId={desktopArrowLavenderId}
              shadowId={desktopShadowId}
            />
          </div>
          <div className="block md:hidden">
            <MobileVerticalDiagram
              tab={activeTab}
              ariaLabel={currentTab.ariaLabel}
              arrowBlueId={mobileArrowBlueId}
              arrowLavenderId={mobileArrowLavenderId}
              shadowId={mobileShadowId}
            />
          </div>
          <figcaption className="border-t border-[#f1f5f9] bg-[#f8fafc] px-4 py-2.5 font-hand text-base !text-[#475569]">
            {currentTab.num} — {currentTab.label} (interactive digital SVG)
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
