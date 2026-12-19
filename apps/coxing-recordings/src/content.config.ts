import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { recordingSchema } from "./recording";

const recordingsCollection = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/recordings" }),
  schema: recordingSchema,
});

export const collections = {
  recordings: recordingsCollection,
};
