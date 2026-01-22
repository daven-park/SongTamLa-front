import type { JobStatus } from '../api/types';

interface Props {
  status: JobStatus;
}

const statusClasses: Record<JobStatus, string> = {
  QUEUED: 'bg-slate-100 text-slate-700',
  PROCESSING: 'bg-blue-100 text-blue-700',
  DONE: 'bg-green-100 text-green-700',
  FAILED: 'bg-red-100 text-red-700',
};

const StatusBadge = ({ status }: Props) => (
  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[status]}`}>
    {status}
  </span>
);

export default StatusBadge;
