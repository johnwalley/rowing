import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const ukTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZoneName: "short",
});

function git(args: string[]) {
  return execFileSync("git", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

/** The last commit that changed this TG file, if visible in the build checkout. */
export function resultsUpdatedAt(filename: string) {
  try {
    const [commit, datetime] = git([
      "log",
      "-1",
      "--format=%H%n%cI",
      "--",
      `:(top)packages/bumps-results-tools/results/tg_format/${filename}`,
    ]).split("\n");
    if (!datetime) return undefined;
    if (git(["rev-parse", "--is-shallow-repository"]) === "true") {
      const shallowFile = git(["rev-parse", "--path-format=absolute", "--git-path", "shallow"]);
      // Git lists a shallow boundary as if it added every file it contains.
      if (readFileSync(shallowFile, "utf8").split("\n").includes(commit)) {
        return undefined;
      }
    }
    return { datetime, label: ukTime.format(new Date(datetime)) };
  } catch {
    // Builds made from an archive or without Git history still show progress.
    return undefined;
  }
}
