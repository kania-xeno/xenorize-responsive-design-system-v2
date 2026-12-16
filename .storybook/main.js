import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ─────────────────────────────────────────────────────────────────────────────
// Story discovery
//
// Public Storybook = every *.stories.* file under src/ EXCEPT files whose
// default-export title is under "Internal/" (QA fixtures, e.g. Internal/Radio/QA).
// Those files are dropped from the story index itself, so they are not in
// merely hidden in the sidebar. The fixture files stay on disk, untouched.
//
// Local QA (fixtures included):
//   npm run storybook                              -> `storybook dev` includes them
//                                                    (existing local workflow)
//   STORYBOOK_INTERNAL_QA=1 npm run build-storybook -> static QA build
//   STORYBOOK_INTERNAL_QA=0 npm run storybook       -> force public view in dev
//
// Anything else (e.g. `npm run build-storybook`, the GitHub Pages deploy) is
// public: fail-safe default is to EXCLUDE Internal stories.
// ─────────────────────────────────────────────────────────────────────────────

const configDir = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(configDir, "../src");
const STORY_FILE = /\.stories\.(js|jsx|mjs|ts|tsx)$/;
const INTERNAL_TITLE = /title:\s*['"`]Internal\//;

const flag = process.env.STORYBOOK_INTERNAL_QA;
const isDevServer = process.argv.includes("dev");
const includeInternal = flag === "1" || (flag !== "0" && isDevServer);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

// Local QA keeps the original glob (identical behaviour, including picking up
// new story files while the dev server runs). The public build uses an explicit
// file list with Internal/* files removed.
const publicStoryFiles = () =>
  walk(srcDir)
    .filter((file) => STORY_FILE.test(file))
    .filter((file) => !INTERNAL_TITLE.test(fs.readFileSync(file, "utf8")))
    .map((file) => path.relative(configDir, file).split(path.sep).join("/"))
    .sort();

/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  stories: includeInternal
    ? ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"]
    : publicStoryFiles(),
  addons: [],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
};

export default config;
