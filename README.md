# songtamla Frontend

React + TypeScript + Vite single-page client for the songtamla media timeline service. Users can upload a video or provide a YouTube link, monitor asynchronous jobs, view detected song segments, and (soon) sign in/out once auth APIs are provided.

## Getting started

```bash
npm install
npm run dev
```

Build output:

```bash
npm run build
```

> **Note:** Vite ^7 currently requires Node.js ≥20.19.0. Update the runtime if the build warns about Node 18.

## Environment variables

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Root URL for the backend (e.g. `https://api.songtamla.com`). Required when real APIs are available. | `''` |
| `VITE_USE_MOCK` | When not set to `false`, the frontend falls back to local mock data to keep the UI functional without a backend. | `true` |

## REST API endpoints

All API calls are made relative to `VITE_API_BASE_URL`. These routes should be provided by the backend:

| Method | URI | Purpose | Notes |
| --- | --- | --- | --- |
| `POST` | `/jobs/video` | Submits a new job using a raw video file. | Expects `multipart/form-data` with field `file`. Responds with `{ jobId, status, ... }`. |
| `POST` | `/jobs/youtube` | Creates a job from a YouTube link. | Body: `{"url": "<https://youtube.com/...>"}` (JSON). |
| `GET` | `/jobs/{jobId}` | Retrieves the latest status of a job. | Used for polling every 4s until `DONE` or `FAILED`. Response should include `status`, `progressText`, optional `videoId`, `steps`, `updatedAt`. |
| `GET` | `/timeline/{videoId}` | Fetches detected segments for a processed video. | Response should include `segments[]` (ordered), optional metadata such as `sourceTitle`, `thumbnailUrl`, `durationSeconds`. |

The frontend currently uses these endpoints in:

- Upload form to submit via `/jobs/video` or `/jobs/youtube`
- Job detail page polling `/jobs/{jobId}`
- Timeline viewer hitting `/timeline/{videoId}`

Adjust these URIs only if both the frontend and backend change in tandem.
