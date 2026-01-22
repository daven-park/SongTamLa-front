import { NavLink, useNavigate } from 'react-router-dom';

const NavBar = () => {
  const navigate = useNavigate();

  const handleCheckJob = () => {
    const jobId = window.prompt('Enter a job ID to check its status:');
    if (jobId) {
      navigate(`/job/${jobId.trim()}`);
    }
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <NavLink to="/" className="text-lg font-semibold tracking-tight text-slate-900">
          songtamla
        </NavLink>
        <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <nav className="flex items-center gap-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition-colors hover:text-slate-900 ${
                  isActive ? 'text-slate-900' : 'text-slate-500'
                }`
              }
            >
              Upload
            </NavLink>
            <button
              onClick={handleCheckJob}
              className="text-slate-500 transition-colors hover:text-slate-900"
            >
              Check Job
            </button>
          </nav>
          <div className="flex items-center gap-2">
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `rounded-md px-3 py-1 transition hover:text-slate-900 ${
                  isActive ? 'text-slate-900' : 'text-slate-500'
                }`
              }
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              className="rounded-md border border-slate-200 px-3 py-1 text-slate-700 transition hover:border-accent hover:text-accent"
            >
              Sign up
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
