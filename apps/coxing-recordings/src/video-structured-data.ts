import type { Recording } from "./recording.ts";

export const thumbnailUrl = (videoId: string) =>
  `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

export function videoStructuredData(recordings: Recording[]) {
  return recordings.map((recording) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${recording.name} - Coxswain Recording`,
    description: recording.description,
    embedUrl: `https://www.youtube.com/embed/${recording.videoId}`,
    thumbnailUrl: thumbnailUrl(recording.videoId),
    uploadDate: recording.uploadDate,
    creator: {
      "@type": recording.creator.type,
      name: recording.creator.name,
      url: recording.creator.url,
    },
  }));
}

export function serializeVideoStructuredData(recordings: Recording[]) {
  // The JSON is inserted into a script element; content must not close it.
  return JSON.stringify(videoStructuredData(recordings)).replaceAll(
    "<",
    "\\u003c",
  );
}
