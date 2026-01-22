import { Link } from 'react-router-dom';
import type { JobDetail } from '../api/types';
import StatusBadge from './StatusBadge';

interface Props {
  job?: JobDetail;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
}

const JobStatusCard = ({ job, loading, error, onRetry }: Props) => {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-2 h-4 w-24 animate-pulse rounded bg-slate-200" />
        <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        <p>{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-4 rounded-md border border-red-200 px-3 py-2 font-medium text-red-700 transition hover:border-red-300"
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  if (!job) {
    return null;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Job ID
          </p>
          <p className="font-mono text-base text-slate-900">{job.jobId}</p>
        </div>
        <StatusBadge status={job.status} />
      </div>
      <p className="mt-4 text-sm text-slate-600">{job.progressText}</p>

      {job.status === 'DONE' && job.videoId && (
        <div className="mt-6">
          <Link
            to={`/timeline/${job.videoId}`}
            className="inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            View Timeline
          </Link>
        </div>
      )}

      {job.status === 'FAILED' && (
        <p className="mt-4 text-sm text-red-600">Please resubmit the job.</p>
      )}
    </div>
  );
};

export default JobStatusCard;
