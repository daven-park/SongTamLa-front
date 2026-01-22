import type { JobDetail, JobSubmissionResponse, TimelineResponse } from './types';

const sampleSegments = [
  {
    id: 'seg-1',
    startTime: 0,
    endTime: 37,
    trackName: 'Opening Theme',
    artistName: 'SongTamLa Bot',
    confidence: 0.92,
  },
  {
    id: 'seg-2',
    startTime: 37,
    endTime: 94,
    trackName: 'Ocean Breeze',
    artistName: 'Hallasan Ensemble',
    confidence: 0.87,
  },
  {
    id: 'seg-3',
    startTime: 94,
    endTime: 154,
    trackName: 'City Lights',
    artistName: 'Data Miners',
    confidence: 0.81,
  },
  {
    id: 'seg-4',
    startTime: 154,
    endTime: 215,
    trackName: 'Closing Signals',
    artistName: 'SongTamLa Bot',
    confidence: 0.95,
  },
];

export const mockTimeline: TimelineResponse = {
  videoId: 1,
  sourceTitle: 'Sample Podcast Episode',
  durationSeconds: 215,
  thumbnailUrl: 'https://placehold.co/320x180?text=songtamla',
  segments: sampleSegments,
};

export const mockJobSubmission = (): JobSubmissionResponse => ({
  jobId: `mock-job-${Math.random().toString(36).slice(2, 8)}`,
  status: 'QUEUED',
  progressText: 'Queued for processing',
  createdAt: new Date().toISOString(),
});

export const mockJobDetail = (jobId: string): JobDetail => {
  const stages: JobDetail['status'][] = ['QUEUED', 'PROCESSING', 'DONE'];
  const stageIndex = Math.floor((Date.now() / 5000) % stages.length);
  const status = stages[stageIndex];
  const progressMap: Record<JobDetail['status'], string> = {
    QUEUED: 'Waiting for an available worker…',
    PROCESSING: 'Analyzing segments…',
    DONE: 'Completed successfully',
    FAILED: 'Processing failed',
  };

  return {
    jobId,
    status,
    progressText: progressMap[status],
    videoId: status === 'DONE' ? mockTimeline.videoId : undefined,
    updatedAt: new Date().toISOString(),
    steps: ['Upload', 'Audio Extraction', 'Song Detection'],
  };
};
