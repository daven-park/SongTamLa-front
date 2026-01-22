import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { fetchJob } from '../api/client';
import JobStatusCard from '../components/JobStatusCard';
import EmptyState from '../components/EmptyState';

const JobDetailPage = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const videoId = jobId ? Number(jobId) : NaN;

  const query = useQuery({
    queryKey: ['job', videoId],
    queryFn: () => fetchJob(videoId),
    enabled: Number.isFinite(videoId),
    refetchOnWindowFocus: false,
    refetchInterval: (queryInstance) => {
      const status = queryInstance.state.data?.status;
      if (!status || status === 'DONE' || status === 'FAILED') {
        return false;
      }
      return 4000;
    },
  });

  if (!jobId || Number.isNaN(videoId)) {
    return (
      <EmptyState
        title="Missing video ID"
        description="Provide a numeric video identifier in the URL to view its status."
        actionLabel="Back home"
        to="/"
      />
    );
  }

  if (query.error) {
    return (
      <EmptyState
        title="Unable to load job"
        description={(query.error as Error).message}
        actionLabel="Retry"
        onRetry={() => query.refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Job detail
        </p>
        <h1 className="text-2xl font-semibold text-slate-900">Status overview</h1>
      </div>

      <JobStatusCard
        job={query.data}
        loading={query.isLoading}
        error={undefined}
        onRetry={() => query.refetch()}
      />

      {query.data && (
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Processing steps
          </p>
          <ol className="mt-4 space-y-4">
            {query.data?.steps?.map((step) => (
              <li key={step} className="flex items-center gap-3 text-sm text-slate-700">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {step}
              </li>
            )) ?? (
              <li className="text-sm text-slate-500">No workflow metadata provided.</li>
            )}
          </ol>

          {query.data.updatedAt && (
            <p className="mt-6 text-xs text-slate-400">
              Updated at {new Date(query.data.updatedAt).toLocaleString()}
            </p>
          )}
        </section>
      )}
    </div>
  );
};

export default JobDetailPage;
