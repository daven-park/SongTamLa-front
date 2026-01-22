import type { TimelineSegment } from '../api/types';
import { formatConfidence, formatTimestamp } from '../lib/format';

interface Props {
  segments: TimelineSegment[];
  activeSegmentId?: string;
  onSelect?: (segment: TimelineSegment) => void;
}

const TimelineList = ({ segments, activeSegmentId, onSelect }: Props) => (
  <ol className="space-y-3">
    {segments.map((segment) => {
      const isActive = activeSegmentId === segment.id;
      return (
        <li
          key={segment.id}
          className={`rounded-lg border border-slate-200 bg-white/90 p-4 transition hover:border-accent hover:bg-white ${
            isActive ? 'border-accent shadow-sm' : ''
          }`}
        >
          <button
            className="flex w-full items-start text-left"
            onClick={() => onSelect?.(segment)}
          >
            <div className="w-40 shrink-0 text-xs font-semibold uppercase tracking-wide text-slate-500">
              {formatTimestamp(segment.startTime)} – {formatTimestamp(segment.endTime)}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900">{segment.trackName}</p>
              <p className="text-xs text-slate-500">{segment.artistName}</p>
            </div>
            <div className="text-xs font-semibold text-slate-600">
              {formatConfidence(segment.confidence)}
            </div>
          </button>
        </li>
      );
    })}
  </ol>
);

export default TimelineList;
