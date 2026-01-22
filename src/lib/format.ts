export const formatTimestamp = (seconds?: number): string => {
  if (seconds === undefined || Number.isNaN(seconds)) {
    return '--:--';
  }

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');

  return `${mins}:${secs}`;
};

export const formatConfidence = (confidence?: number): string => {
  if (confidence === undefined || Number.isNaN(confidence)) {
    return '—';
  }

  return `${Math.round(confidence * 100)}%`;
};
