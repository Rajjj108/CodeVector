// cleanup.mjs: removes unused code from CodeVector.
// Run from the repository root:   node cleanup.mjs
// Check the result with `git status` / `git diff`. Undo (before committing) with: git restore .
import fs from "fs";

if (!fs.existsSync("server/server.js") || !fs.existsSync("client/src/main.jsx")) {
  console.error("Run this from the CodeVector repository root (the folder with client/ and server/).");
  process.exit(1);
}

/* ---------- 1. files to delete ---------- */
const list = (dir, names) => names.trim().split(/\s+/).map((n) => `${dir}${n}`);

const DELETE = [
  ...list("", "tmp_convert.mjs tree-gen.cjs tree.txt replace_lc.cjs replace_lc.js question-bank/stats.json"),
  ...list("client/", "README.md"),
  ...list("client/src/", `App.css firebase.js
    api/dashboardApi.js api/submissionApi.js
    utils/auth.js utils/axios.js
    pages/ProblemPage.jsx
    services/codeService.js services/problemService.js services/progressService.js
    services/userService.js services/focusService.js services/firestoreProgress.js`),
  ...list("client/src/components/", `GlassCard.jsx HoverRow.jsx LoadingScreen.jsx shared/SolvedStats.jsx
    analytics/DifficultyChart.jsx analytics/FastestSolveCard.jsx analytics/ProgressChart.jsx
    analytics/StreakTracker.jsx analytics/SubmissionHeatmap.jsx analytics/TotalTimeCard.jsx
    dashboard/MockTests.jsx dashboard/NotesSection.jsx dashboard/ProgressChart.jsx
    dashboard/StreakCard.jsx dashboard/UserSummary.jsx
    dsa/ProgressStats.jsx dsa/TrackerHeader.jsx dsa/TrackerStats.jsx`),
  ...list("server/", `checkDb.js checkDbCjs.cjs seedProblems.js judgeWorker.js seed/seedProblem.js
    judge/evaluate.js judge/executeCpp.js judge/executeJava.js judge/executeJs.js
    judge/executePython.js judge/queue.js judge/runSubmission.js judge/testCaseRunner.js
    utils/cronJobs.js utils/generateFile.js utils/problemLoader.js utils/sendEmail.js
    utils/streakHelpers.js utils/streakUtils.js
    models/Problem.js models/Heatmap.js
    routes/problems.js routes/analytics.js routes/dashboardSummary.js routes/auth.js routes/submissionRoutes.js
    scripts/buildIndex.js scripts/debugDataset.js scripts/extractImages.js
    scripts/rebuildAllProblems.js scripts/rebuildDatasetbyTopics.js scripts/testJudge.js
    data/questions.js data/questions.json
    data/question-bank/indexes/idMap.json data/question-bank/indexes/difficultyIndex.json
    data/question-bank/indexes/topicDifficultyIndex.json data/question-bank/indexes/imagesIndex.json
    data/question-bank/indexes/stats.json`),
];

/* ---------- 2. edits inside files that stay ---------- */
const failures = [];

const edit = (file, fn) => {
  const raw = fs.readFileSync(file, "utf-8");
  const crlf = raw.includes("\r\n");
  let text = raw.replace(/\r\n/g, "\n");
  const tools = {
    // remove every line that matches
    dropLines(re) {
      text = text.split("\n").filter((l) => !re.test(l)).join("\n");
    },
    // replace one block; report it if the block is not there
    swap(find, repl, label) {
      const found = typeof find === "string" ? text.includes(find) : find.test(text);
      if (found) text = text.replace(find, () => repl);
      else if (label) failures.push(`${file}: could not find ${label}`);
    },
  };
  fn(tools);
  fs.writeFileSync(file, crlf ? text.replace(/\n/g, "\r\n") : text);
};

edit("client/src/pages/CodeEditor.jsx", (t) => {
  t.dropLines(/^import .*(components\/AppBackground|services\/firestoreProgress|services\/focusService)["'];/);
});

edit("client/src/api/analyticsApi.js", (t) => {
  t.swap(/[\s\S]*/, `import api from "./axios";

export const getHeatmap = () =>
  api.get("/analytics/heatmap");
`);
});

edit("server/server.js", (t) => {
  t.dropLines(/^import (problemsRoute|dashboardSummary|analyticsRoute|submissionRoutes|protect) from /);
  t.dropLines(/^import ["']\.\/utils\/cronJobs\.js["'];|^import \{ fork \}/);
  t.dropLines(/^app\.use\("\/api\/(problems|submission)",|^app\.use\("\/api\/dashboard", dashboardSummary\)|^app\.use\("\/api\/analytics", analyticsRoute\)/);
  if (fs.existsSync("server/judgeWorker.js")) {
    t.swap(/\/\* ===== Judge Worker[\s\S]*?export \{ judgeWorker \};\n\n/, "", "the judge worker block");
    t.swap(/\/\* ===== Protected Test ===== \*\/[\s\S]*?\n\}\);\n\n/, "", "the /api/protected test route");
  }
});

edit("server/routes/analyticsRoutes.js", (t) => {
  if (/getTotalCodingTime/.test(fs.readFileSync("server/routes/analyticsRoutes.js", "utf-8"))) t.swap(/import \{\n[\s\S]*?\} from "\.\.\/controllers\/analyticsController\.js";/,
    `import { getHeatmap } from "../controllers/analyticsController.js";`, "the controller import");
  t.dropLines(/router\.get\("\/(total-time|avg-difficulty|fastest)"/);
});

edit("server/controllers/analyticsController.js", (t) => {
  t.dropLines(/^import Heatmap /);
  if (/getTotalCodingTime/.test(fs.readFileSync("server/controllers/analyticsController.js", "utf-8")))
    t.swap(/\/\* =+ TOTAL CODING TIME[\s\S]*?(?=\/\* =+ HEATMAP)/, "", "the unused analytics functions");
});

edit("server/routes/dashboardRoutes.js", (t) => {
  t.dropLines(/^\s*(getInterviewData|getTestsData),|router\.get\("\/(interview|tests)"/);
});

edit("server/controllers/dashboardController.js", (t) => {
  t.dropLines(/^import Heatmap /);
  t.swap(/const todayStr = \(\) => \{\n  const d = new Date\(\);\n  const y[\s\S]*?\n\};\n\n(?=\/\* =+ SUMMARY)/, "");
  t.swap(/\/\* =+ INTERVIEW SECTION[\s\S]*?(?=\/\* =+ ACTIVITY TIMELINE)/, "");
});

edit("server/controllers/authController.js", (t) => {
  t.swap(/\n+export const getTestsData[\s\S]*$/, "\n");
});

edit("server/controllers/submissionController.js", (t) => {
  t.swap(/\/\* ─── Today's date string[^\n]*\nconst todayStr = \(\) => \{[\s\S]*?\n\};\n\n/, "");
});

edit("server/controllers/codeController.js", (t) => {
  // "uuid" was never listed in package.json; it only came in through packages we are removing
  t.swap(`import { v4 as uuid } from "uuid";`, `import { randomUUID as uuid } from "crypto";`);
  // Python starter code uses List[...] / Optional[...], which needs this import
  if (!/from typing import \*/.test(fs.readFileSync("server/controllers/codeController.js", "utf-8")))
    t.swap("import json, sys\n", "import json, sys\nfrom typing import *\n", "the Python harness imports");
  // Java writes straight into the temp folder, so the folder must exist first
  if (!/ensureDir\(dir\);/.test(fs.readFileSync("server/controllers/codeController.js", "utf-8")))
    t.swap(/const dir\s+= TEMP_DIR;\n/, `const dir        = TEMP_DIR;\n      ensureDir(dir);\n`, "the Java temp folder line");
});

edit("server/judge/baseExecutor.js", (t) => {
  t.dropLines(/^import \{ execute(Js|Python|Cpp|Java) \}/);
  t.swap(/\n*\/\* =+ \*\/\n\/\*\s+LANGUAGE ROUTER[\s\S]*$/, "\n");
});

// Security fix: /api/code/run executed code for anyone on the internet without login
edit("server/routes/code.js", (t) => {
  t.swap(`router.post("/run", runCode);`, `router.post("/run", protect, runCode);`);
  if (!/import protect/.test(fs.readFileSync("server/routes/code.js", "utf-8")))
    t.swap(`import { runCode }`, `import protect from "../middleware/authMiddleware.js";\nimport { runCode }`, "the runCode import");
});

edit(".gitignore", (t) => {
  if (!/server\/temp/.test(fs.readFileSync(".gitignore", "utf-8")))
    t.swap(/\n*$/, "\nserver/temp/\n");
});

/* dead code inside pages that stay */
edit("client/src/pages/CodeEditor.jsx", (t) => {
  t.swap(/\/\* ── Decode JWT to get user email[^\n]*\nconst getEmailFromToken = \(\) => \{[\s\S]*?\n\};\n\n/, "");
});
edit("client/src/pages/DsaTracker.jsx", (t) => {
  t.swap(/(\/\*[^\n]*\*\/\n)?const Ring = \([\s\S]*?(?=\/\*[^\n]*\*\/\nconst DsaTracker|\/\* ═+ \*\/\nconst DsaTracker)/, "");
});
edit("client/src/pages/Dashboard.jsx", (t) => {
  t.swap(/(\/\*[^\n]*\*\/\n)?const Ring = \([\s\S]*?\n\};\n\n/, "");
});
edit("client/src/pages/Landing.jsx", (t) => {
  t.dropLines(/^\s*const navigate = useNavigate\(\);|^import \{ useNavigate \} from ["']react-router-dom["'];/);
});
edit("client/src/pages/Notes.jsx", (t) => {
  t.dropLines(/^const DIFF_COLOR = \{.*\};$/);
});
edit("client/src/components/editor/ProblemDescription.jsx", (t) => {
  t.swap("useState, useCallback }", "useState }");
});

if (failures.length) {
  console.error("\nSTOPPED: your files differ from the version this script was written for.");
  failures.forEach((f) => console.error("  - " + f));
  console.error("No files were deleted. Run `git restore .` to undo the edits.");
  process.exit(1);
}

let removed = 0;
for (const f of DELETE) {
  if (fs.existsSync(f)) { fs.rmSync(f); removed++; }
}
for (const d of ["server/temp", "server/seed", "question-bank",
  "client/src/services", "client/src/utils", "client/src/components/shared"]) {
  if (d === "server/temp") {
    if (fs.existsSync("server/temp/run")) removed += fs.readdirSync("server/temp/run").length;
    fs.rmSync(d, { recursive: true, force: true });
  }
  else if (fs.existsSync(d) && fs.readdirSync(d).length === 0) fs.rmdirSync(d);
}
console.log(`Done. Deleted ${removed} files and edited the files that referred to them.`);
console.log("Next: remove the unused packages (see CLEANUP_GUIDE.md, step 4).");