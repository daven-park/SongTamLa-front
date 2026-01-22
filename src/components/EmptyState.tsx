import { Link } from 'react-router-dom';

interface Props {
  title: string;
  description?: string;
  actionLabel?: string;
  to?: string;
  onRetry?: () => void;
}

const EmptyState = ({ title, description, actionLabel, to, onRetry }: Props) => {
  const ActionComponent = () => {
    if (to) {
      return (
        <Link
          to={to}
          className="inline-flex items-center justify-center rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
        >
          {actionLabel ?? 'Go home'}
        </Link>
      );
    }

    if (onRetry) {
      return (
        <button
          onClick={onRetry}
          className="inline-flex items-center justify-center rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
        >
          {actionLabel ?? 'Retry'}
        </button>
      );
    }

    return null;
  };

  return (
    <div className="rounded-lg border border-dashed border-slate-200 bg-white px-8 py-10 text-center">
      <p className="text-base font-semibold text-slate-900">{title}</p>
      {description && <p className="mt-2 text-sm text-slate-500">{description}</p>}
      {(to || onRetry) && <div className="mt-6">{ActionComponent()}</div>}
    </div>
  );
};

export default EmptyState;
