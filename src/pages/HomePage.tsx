import type { ChangeEvent, DragEvent, FormEvent } from 'react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { submitVideoJob, submitYoutubeJob } from '../api/client';
import type { JobSubmissionResponse } from '../api/types';

const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB

const HomePage = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [createdJob, setCreatedJob] = useState<JobSubmissionResponse | null>(null);

  const resetError = () => setError(null);

  const validateFile = (file: File): boolean => {
    if (!file.type.startsWith('video/')) {
      setError('Only video files are supported at the moment.');
      return false;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError('File is larger than 500MB.');
      return false;
    }
    return true;
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && validateFile(file)) {
      resetError();
      setSelectedFile(file);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && validateFile(file)) {
      resetError();
      setSelectedFile(file);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    resetError();

    if (!selectedFile && !youtubeUrl) {
      setError('Select a video file or provide a YouTube URL.');
      return;
    }

    if (youtubeUrl) {
      const isValidUrl = /^https?:\/\/(www\.)?(youtube\.com|youtu\.be)/i.test(youtubeUrl);
      if (!isValidUrl) {
        setError('Enter a valid YouTube link.');
        return;
      }
    }

    setSubmitting(true);
    try {
      let job: JobSubmissionResponse;
      if (selectedFile) {
        job = await submitVideoJob(selectedFile);
      } else {
        job = await submitYoutubeJob(youtubeUrl);
      }
      setCreatedJob(job);
      setSelectedFile(null);
      setYoutubeUrl('');
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : 'Failed to create job.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white px-8 py-10 shadow-sm">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Upload
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">
            Send a video or YouTube link for timeline analysis
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            songtamla asynchronously extracts song segments from your source media. Submit a file
            or link and check the job status anytime.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <div
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleDrop}
            className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 px-6 py-10 text-center"
          >
            <p className="text-sm font-medium text-slate-800">
              Drag & drop a video file or{' '}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-accent underline-offset-2 hover:underline"
              >
                select from your device
              </button>
            </p>
            {selectedFile ? (
              <p className="mt-3 text-sm text-slate-600">
                Selected: <span className="font-medium">{selectedFile.name}</span>
              </p>
            ) : (
              <p className="mt-2 text-xs text-slate-500">MP4 / MOV up to 500MB.</p>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">YouTube link (optional)</label>
            <input
              type="url"
              placeholder="https://youtube.com/watch?v=..."
              value={youtubeUrl}
              onChange={(event) => {
                resetError();
                setYoutubeUrl(event.target.value);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-800 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
          >
            {submitting ? 'Submitting…' : 'Submit for Processing'}
          </button>
        </form>
      </section>

      {createdJob && (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-5 text-sm text-slate-600">
          <p>
            Job created:{' '}
            <span className="font-mono font-semibold text-slate-900">{createdJob.jobId}</span>
          </p>
          <Link
            to={`/job/${createdJob.jobId}`}
            className="mt-3 inline-flex text-accent underline-offset-4 hover:underline"
          >
            View job status
          </Link>
        </div>
      )}
    </div>
  );
};

export default HomePage;
