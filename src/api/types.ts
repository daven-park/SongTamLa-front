export type JobStatus = 'QUEUED' | 'PROCESSING' | 'DONE' | 'FAILED';

export interface JobSubmissionResponse {
  jobId: string;
  status: JobStatus;
  videoId?: number;
  progressText?: string;
  message?: string;
  createdAt?: string;
}

export interface JobDetail extends JobSubmissionResponse {
  updatedAt?: string;
  steps?: string[];
}

export interface TimelineSegment {
  id: string;
  startTime: number;
  endTime: number;
  trackName: string;
  artistName: string;
  confidence?: number;
}

export interface TimelineResponse {
  videoId: number;
  sourceTitle?: string;
  durationSeconds?: number;
  thumbnailUrl?: string;
  segments: TimelineSegment[];
}

export interface ApiError {
  message: string;
  status?: number;
}
