import { Route, Routes } from 'react-router-dom';
import EmptyState from './components/EmptyState';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import JobDetailPage from './pages/JobDetailPage';
import TimelinePage from './pages/TimelinePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

const App = () => (
  <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">
    <NavBar />
    <main className="mx-auto max-w-6xl px-6 py-10">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/job/:jobId" element={<JobDetailPage />} />
        <Route path="/timeline/:videoId" element={<TimelinePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route
          path="*"
          element={
            <EmptyState
              title="Not found"
              description="The requested view does not exist."
              actionLabel="Back to upload"
              to="/"
            />
          }
        />
      </Routes>
    </main>
  </div>
);

export default App;
