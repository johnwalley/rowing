import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { recordingSchema } from "./recording.ts";
import {
  serializeVideoStructuredData,
  videoStructuredData,
} from "./video-structured-data.ts";

const recordingsDir = new URL("./content/recordings/", import.meta.url);
const recordings = readdirSync(recordingsDir)
  .filter((file) => file.endsWith(".json"))
  .map((file) =>
    recordingSchema.parse(
      JSON.parse(readFileSync(new URL(file, recordingsDir), "utf8")),
    ),
  );

const recording = recordingSchema.parse({
  id: "example",
  name: "Example race",
  year: "2009",
  description: "Coxswain recording of the race.",
  cox: "Example coxswain",
  videoId: "BOxYoHi0ugA",
  uploadDate: "2012-06-28T16:14:20-07:00",
  creator: {
    type: "Organization",
    name: "Example video publisher",
    url: "https://www.youtube.com/channel/UCNNHJHtHQAhFxWB9LqybD_g",
  },
});

test("VideoObject uses the publication timestamp and publisher, not race year or coxswain", () => {
  assert.deepEqual(videoStructuredData([recording]), [
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: "Example race - Coxswain Recording",
      description: "Coxswain recording of the race.",
      embedUrl: "https://www.youtube.com/embed/BOxYoHi0ugA",
      thumbnailUrl: "https://i.ytimg.com/vi/BOxYoHi0ugA/hqdefault.jpg",
      uploadDate: "2012-06-28T16:14:20-07:00",
      creator: {
        "@type": "Organization",
        name: "Example video publisher",
        url: "https://www.youtube.com/channel/UCNNHJHtHQAhFxWB9LqybD_g",
      },
    },
  ]);
});

test("schema rejects invalid, missing or timezone-less upload dates", () => {
  for (const uploadDate of [
    undefined,
    "2012",
    "2012-06-28",
    "2012-06-28T16:14:20",
    "2012-02-30T00:00:00Z",
    "not a date",
  ]) {
    assert.equal(
      recordingSchema.safeParse({ ...recording, uploadDate }).success,
      false,
      String(uploadDate),
    );
  }
  assert.ok(
    recordingSchema.safeParse({
      ...recording,
      uploadDate: "2012-06-28T23:14:20Z",
    }).success,
  );
});

test("schema rejects blank or missing descriptions and creator metadata", () => {
  for (const description of [undefined, "", "   "]) {
    assert.equal(
      recordingSchema.safeParse({ ...recording, description }).success,
      false,
    );
  }
  for (const creator of [
    undefined,
    { type: "Person", name: "Person" },
    { ...recording.creator, url: "" },
    { ...recording.creator, url: "not a URL" },
    { ...recording.creator, name: "   " },
  ]) {
    assert.equal(
      recordingSchema.safeParse({ ...recording, creator }).success,
      false,
    );
  }
});

test("JSON-LD is safe to embed in a script and round-trips text", () => {
  const content = { ...recording, description: "<test></script>" };
  const json = serializeVideoStructuredData([content]);
  assert.ok(!json.includes("<"));
  assert.deepEqual(JSON.parse(json), videoStructuredData([content]));
});

test("all catalogue recordings generate complete, distinct video objects", () => {
  assert.ok(recordings.length > 0);
  const data: ReturnType<typeof videoStructuredData> = JSON.parse(
    serializeVideoStructuredData(recordings),
  );
  assert.equal(data.length, recordings.length);
  assert.equal(
    new Set(recordings.map((r) => r.videoId)).size,
    recordings.length,
  );
  assert.equal(new Set(data.map((video) => video.name)).size, data.length);
  assert.equal(
    new Set(data.map((video) => video.description)).size,
    data.length,
  );
  for (const [index, r] of recordings.entries()) {
    const video = data[index];
    assert.equal(video.uploadDate, r.uploadDate);
    assert.equal(video.description, r.description);
    assert.equal(video.creator.url, r.creator.url);
    assert.equal(video.creator.name, r.creator.name);
    assert.equal(video.embedUrl, `https://www.youtube.com/embed/${r.videoId}`);
    assert.equal(
      video.thumbnailUrl,
      `https://i.ytimg.com/vi/${r.videoId}/hqdefault.jpg`,
    );
  }
});
