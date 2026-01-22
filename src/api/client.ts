import { mockJobDetail, mockJobSubmission, mockTimeline } from "./mockData";
import type {
  JobDetail,
  JobSubmissionResponse,
  TimelineResponse,
} from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";
const mockEnabled = (import.meta.env.VITE_USE_MOCK ?? "true") !== "false";

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  if (!API_BASE_URL) {
    throw new Error("VITE_API_BASE_URL is not configured");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: "application/json",
      ...init?.headers,
    },
    ...init,
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `API request failed (${response.status}): ${
        errorBody || response.statusText
      }`
    );
  }

  return response.json() as Promise<T>;
};

const executeOrMock = async <T>(
  executor: () => Promise<T>,
  fallback: () => T
): Promise<T> => {
  if (mockEnabled) {
    return fallback();
  }

  try {
    return await executor();
  } catch (error) {
    if (mockEnabled) {
      console.warn("[songtamla] Falling back to mock data", error);
      return fallback();
    }

    throw error;
  }
};

export const submitVideoJob = async (
  file: File
): Promise<JobSubmissionResponse> => {
  console.log("[songtamla] upload start", {
    name: file.name,
    size: file.size,
    type: file.type,
    api: API_BASE_URL,
  });
  const formData = new FormData();
  formData.append("file", file);

  return executeOrMock(
    () =>
      request<JobSubmissionResponse>("/api/videos/upload", {
        method: "POST",
        body: formData,
      }),
    mockJobSubmission
  );
};

export const submitYoutubeJob = async (
  youtubeUrl: string
): Promise<JobSubmissionResponse> =>
  executeOrMock(
    () =>
      request<JobSubmissionResponse>("/api/videos/youtube", {
        method: "POST",
        // Spring controller expects @RequestParam("url"), so send form-encoded
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ url: youtubeUrl }),
      }),
    mockJobSubmission
  );

export const fetchJob = async (videoId: number): Promise<JobDetail> =>
  executeOrMock(
    () => request<JobDetail>(`/api/videos/${videoId}`),
    () => mockJobDetail(String(videoId))
  );

export const fetchTimeline = async (
  videoId: number
): Promise<TimelineResponse> =>
  executeOrMock(
    () => request<TimelineResponse>(`/api/videos/${videoId}`),
    () => ({
      ...mockTimeline,
      videoId: videoId || mockTimeline.videoId,
    })
  );

export const isMockApi = mockEnabled;
