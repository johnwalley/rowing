import { z } from "astro/zod";

export const recordingSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1),
  year: z.string(),
  description: z.string().trim().min(1),
  cox: z.string(),
  videoId: z.string().regex(/^[\w-]{11}$/),
  // The video's first publication timestamp, not the year of the race.
  uploadDate: z.iso.datetime({ offset: true }),
  // The video creator/publisher, not necessarily the coxswain.
  creator: z.object({
    type: z.enum(["Person", "Organization"]),
    name: z.string().trim().min(1),
    url: z.url({ protocol: /^https$/ }),
  }),
});

export type Recording = z.infer<typeof recordingSchema>;
