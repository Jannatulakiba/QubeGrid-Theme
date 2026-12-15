# শুরু করুন
1. AI ব্যবহারের নিয়ম নিশ্চিত করুন। Assessment document নিজের কাছে রাখুন। Node.js compatible LTS ও Git install করুন: https://nodejs.org/ এবং https://git-scm.com/ । `node -v`, `npm -v` দেখুন।
2. নতুন project হলে parent folder-এ `npx create-next-app@latest qubegrid-theme --use-npm` চালিয়ে recommended defaults (TypeScript, ESLint, Tailwind, App Router) নির্বাচন করুন। `cd qubegrid-theme` তারপর `npm run dev`। Existing project হলে scaffold নয়; তার README অনুসরণ করুন।
3. ZIP extract করে qubegrid-guide folder project root-এ copy করুন। `qubegrid-guide/skills/`-এর তিনটি folder project root-এর `.agents/skills/`-এ copy করুন; existing skill overwrite করবেন না। Antigravity-তে project root open করুন। Skill না দেখালে agent-কে সরাসরি SKILL.md পড়তে বলুন।
4. MASTER_PROMPT.md copy করে planning chat-এ দিন। Plan approve করে PHASE_PROMPTS.md থেকে একবারে একটি phase দিন। PROGRESS.md update করুন।
5. `npm run dev` → http://localhost:3000 । package.json scripts দেখে `npm run lint` (যদি থাকে), `npx tsc --noEmit`, `npm run build` চালান। ACCEPTANCE_TESTS.md manually check করুন।
6. README_TEMPLATE.md অনুযায়ী README লিখুন; GitHub-এ নিজের repo push করুন এবং Vercel import/deploy করুন। Incognito-তে যাচাই করে form-এ জমা দিন।
