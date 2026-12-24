import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

test("fonts ship with the repo, so a build never waits on Google Fonts", () => {
  for (const dir of ["app", "components", "lib"]) {
    const files = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter(
      (file) => /\.tsx?$/.test(file) && !file.includes(".test.") && !/ \d+\.tsx?$/.test(file)
    );
    for (const file of files) {
      expect(readFileSync(join(dir, file), "utf8"), join(dir, file)).not.toContain("next/font/google");
    }
  }
});
