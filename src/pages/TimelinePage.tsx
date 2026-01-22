import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { fetchTimeline } from '../api/client';
import EmptyState from '../components/EmptyState';
import TimelineList from '../components/TimelineList';
import { formatTimestamp } from '../lib/format';

const TimelinePage = () => {
  const { videoId } = useParams<{ videoId: string }>();
  const numericVideoId = videoId ? Number(videoId) : NaN;
  const [activeSegmentId, setActiveSegmentId] = useState<string | undefined>();

  const query = useQuery({
    queryKey: ['timeline', numericVideoId],
    queryFn: () => fetchTimeline(numericVideoId),
    enabled: Number.isFinite(numericVideoId),
    refetchOnWindowFocus: false,
  });

  if (!videoId || Number.isNaN(numericVideoId)) {
    return (
      <EmptyState
        title='Missing video ID'
        description='Provide a numeric video identifier in the URL to view the detected songs.'
        actionLabel='Back home'
        to='/'
      />
    );
  }

  if (query.isError) {
    return (
      <EmptyState
        title='Unable to load timeline'
        description={(query.error as Error).message}
        actionLabel='Retry'
        onRetry={() => query.refetch()}
      />
    );
  }

  if (query.isLoading || !query.data) {
    return (
      <div className='rounded-xl border border-slate-200 bg-white p-6'>
        <div className='h-5 w-32 animate-pulse rounded bg-slate-200' />
        <div className='mt-4 space-y-3'>
          <div className='h-16 w-full animate-pulse rounded bg-slate-100' />
          <div className='h-16 w-full animate-pulse rounded bg-slate-100' />
        </div>
      </div>
    );
  }

  const { segments, durationSeconds, thumbnailUrl, sourceTitle } = query.data;

  const handleDownloadJSON = () => {
    const blob = new Blob([JSON.stringify(query.data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${videoId}-timeline.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadCSV = () => {
    const header = 'start,end,track,artist,confidence';
    const rows = segments
      .map((segment) =>
        [
          formatTimestamp(segment.startTime),
          formatTimestamp(segment.endTime),
          segment.trackName,
          segment.artistName,
          segment.confidence ?? '',
        ]
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(','),
      )
      .join('\n');
    const blob = new Blob([`${header}\n${rows}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${videoId}-timeline.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (!segments?.length) {
    return (
      <EmptyState
        title='No timeline data'
        description='The backend did not return any detected songs.'
        actionLabel='Back home'
        to='/'
      />
    );
  }

  return (
    <div className='space-y-6'>
      <div className='flex flex-wrap items-center justify-between gap-4'>
        <div>
          <p className='text-sm font-semibold uppercase tracking-wide text-slate-500'>
            Timeline
          </p>
          <h1 className='text-2xl font-semibold text-slate-900'>
            {sourceTitle ?? 'Untitled source'}
          </h1>
          {durationSeconds && (
            <p className='text-sm text-slate-500'>
              Duration {formatTimestamp(durationSeconds)}
            </p>
          )}
        </div>
        <div className='flex gap-2'>
          <button
            onClick={handleDownloadJSON}
            className='rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900'
          >
            Download JSON
          </button>
          <button
            onClick={handleDownloadCSV}
            className='rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900'
          >
            Download CSV
          </button>
        </div>
      </div>

      <div className='grid gap-6 lg:grid-cols-[320px,1fr]'>
        <div className='rounded-xl border border-slate-200 bg-white p-4'>
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt={sourceTitle ?? 'Video thumbnail'}
              className='h-auto w-full rounded-lg object-cover'
            />
          ) : (
            <div className='flex h-40 items-center justify-center rounded-lg bg-slate-100 text-sm text-slate-500'>
              No thumbnail
            </div>
          )}
              <p className='mt-3 text-xs uppercase tracking-wide text-slate-500'>Video ID</p>
              <p className='font-mono text-sm text-slate-800'>{numericVideoId}</p>
            </div>

        <div className='rounded-xl border border-slate-200 bg-slate-50/70 p-6'>
          <TimelineList
            segments={segments}
            activeSegmentId={activeSegmentId}
            onSelect={(segment) => setActiveSegmentId(segment.id)}
          />
        </div>
      </div>
    </div>
  );
};

export default TimelinePage;
