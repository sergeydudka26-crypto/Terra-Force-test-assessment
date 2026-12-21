# Core Rules (always loaded)

Each rule has an ID and a status: **[enforced]** (a tool or CI fails on it),
**[convention]** (review only), **[target]** (desired state, not yet true everywhere).
Follow [target] rules for all new code. Do not mass-refactor old code unless asked.
This is the only place the status tags are defined.

## Scope and change discipline

- CORE-1 [convention] Change only what the task requires. No drive-by refactors, renames or formatting of untouched code.
- CORE-2 [convention] Before editing, read the surrounding feature end to end. The file list per stack is the feature contract in `backend/AGENTS.md` and the resource contract in `frontend/AGENTS.md`.
- CORE-3 [convention] Do not add a dependency without asking. State what it replaces and why. Packages that a rule file marks as pre-approved are the exception.
- CORE-4 [convention] Large or multi-file changes: present a short plan first. Ambiguous task: ask one focused question instead of guessing.

## Verification and honesty

- CORE-5 [convention] Verify APIs against installed code (`backend/vendor`, `frontend/node_modules`), not memory. Next.js docs ship in `frontend/node_modules/next/dist/docs/`.
- CORE-6 [convention] Never report a check, test or build as passing unless you ran it in this session. Quote failures; do not hide them.
- CORE-7 [convention] No placeholders (`// ...rest of code`, `TODO: implement`). Deliver complete, working code.

## Data and schema safety

- CORE-8 [convention] Never edit a committed migration. Add a new one. Only exception: adding `declare(strict_types=1);` to the top (BE-13).
- CORE-9 [convention] Destructive behaviour (delete, cascade, truncate) must be explicit in code, in the migration and in a test.
- CORE-10 [convention] Never commit secrets. Use `.env.example` for new variables.

## Security

- CORE-11 [convention] Treat all request input as untrusted. Validate server-side even if the UI validates.
- CORE-12 [convention] Never interpolate user input into SQL, shell commands or HTML (`dangerouslySetInnerHTML` needs approval).

## Generated and managed files

- CORE-13 [convention] Do not hand-edit content between `BEGIN:`/`END:` markers (for example in `frontend/AGENTS.md`, rewritten by `next dev`). Put project rules outside the markers.
- CORE-14 [convention] Keep `.clinerules` and `.cursorrules` as thin pointers to `AGENTS.md`. Do not copy rules into them.

## Writing rules

- CORE-15 [convention] A new rule must be checkable, say what enforces it, and live in exactly one file. If a review comment repeats twice, turn it into a rule or a lint check.

## Plan tasks and completion

- CORE-16 [convention] A plan task (P*-*) is done only when every clause of its "Готово, когда" is proven. In the report, list per task: clause -> file:line or command output. A partly done task stays unticked; name what is missing.
- CORE-17 [convention] No dead code. A new class, enum, resource, trait or config must be used by the code in the same change. Before finishing run `grep -rn "<NewName>" app routes tests` and show that it has callers.
- CORE-18 [convention] If a change removes a column, relation or route, grep the whole repo for its old name and update every use (relations, requests, resources, seeders, tests).
- CORE-19 [convention] Do not write "tests pass" or "PHPStan green" without the command output from this session (CORE-6). If PHP/composer is unavailable, say so and stop; do not guess.

## Keeping rules true

- CORE-20 [convention] Rules describe reality. When a change installs a package, adds a script, or makes a [target] rule true, update the affected rule files and the stack line in `<stack>/AGENTS.md` in the same change, and change the rule's tag. Check: every version in a stack line matches `npm ls --depth=0` / `composer show`, and no rule says "not installed yet" about something that is installed. Seen (at 7de6422): the frontend rules said TanStack Query and a test setup were not installed after both existed, and `frontend/AGENTS.md` said "MUI 9 + MUI X DataGrid" while `package.json` has MUI 5.16 and the repo's own grid.

## Keeping dependency and tool claims true

- CORE-21 [convention] Edits to `package.json` / `package-lock.json` are verified by `rm -rf node_modules && npm ci` exiting 0 in `frontend/`. No `--force` or `--legacy-peer-deps` to paper over peer conflicts; before a major bump run `npm view <pkg> peerDependencies` (relevant: msw, storybook, vitest).
- CORE-22 [convention] The definition-of-done commands and the CI steps must match; whenever a new DoD check is added, add it to `.github/workflows/quality.yml` in the same change. Workflows live only in the root `.github/workflows/`.
- CORE-23 [convention] Rule files (`.agents/rules/*.md`, `AGENTS.md`) pass `npm run format:check` in `frontend/`; run prettier after editing such a file.
- CORE-24 [convention] No tool artifacts are committed: `install.log`, Storybook `*.lock` files, `storybook-static/`, `storybook.log`.

## Config-referenced directories exist in git

- CORE-25 [convention] Every directory referenced by a config file (phpunit.xml, phpstan.neon, vitest.config, tsconfig) must exist in git: `git ls-files <dir>` returns at least one file. Empty folders are not stored by git, so they are absent on CI and any testsuite/analysis pointing at them fails. When removing such a directory, remove its config block too.

## Test coverage

- CORE-26 [target] Пороги покрытия. Backend: покрытие строк не ниже 80% — [convention], цель 85-90%. Frontend: statements и lines не ниже 80%, functions не ниже 80%, branches не ниже 75% — [target], текущее значение 14.93%, цель 85-90%. Ни одно правило не утверждает, что frontend-порог проверяется в CI или выполнен. Ни один исходный файл не ниже 60%, кроме файлов из документированного списка исключений. Проверка: вывод команды покрытия (`php artisan test --coverage` / `npm run test:coverage`) превышает пороги.
- CORE-27 [target] Храповик. Пороги в `frontend/vitest.config.mts` и значение `--min` в CI только растут и ставятся только равным достигнутому. Снижать порог, чтобы CI позеленел, запрещено. Снижение возможно только с явного разрешения владельца. Проверка: сравнить текущий порог с предыдущей версией в конфиге и в CI.
- CORE-28 [target] Измеряется всё. Покрытие считается по ВСЕМ исходным файлам, а не только по тем, что загрузили тесты (frontend: `coverage.include` покрывает `src/**` и `app/**`). Исключения (stories, тесты, тестовые хелперы, типы, *.d.ts, сгенерированный код) перечислены в одном месте в конфиге, у каждого комментарий с причиной. Файл нельзя исключить из-за того, что его трудно тестировать. `@codeCoverageIgnore` и `/* v8 ignore */` допустимы только с комментарием-причиной и с разрешением владельца. Проверка: блок `coverage` в `frontend/vitest.config.mts` содержит все исключения с причинами.
- CORE-29 [target] Тест без ассертов на поведение не засчитывается. Тест, который выполняет код без проверки ответа, состояния БД или того, что видит пользователь, не считается покрытием. Snapshot-тест ради процента запрещён (TEST-10, TEST-17, FTEST-2). Проверка: у каждого нового теста есть `assert` / `expect`.
- CORE-30 [target] Тесты описывают текущее поведение. Если тест вскрыл баг или расхождение с правилом (например, правило требует 422, а код игнорирует ключ), не правь продуктовый код в том же изменении: опиши расхождение в отчёте и предложи отдельную задачу (CORE-1). Проверка: отчёт содержит описание расхождений, а дифф продуктового кода не содержит исправлений, вызванных тестами.
- CORE-31 [target] Тесты не меняют отслеживаемые git файлы. Команда, пишущая на диск (например, lang/*.php), работает во временной папке. Проверка: после запуска тестов `git status` чистый.
- CORE-33 [convention] При правке через shell не используйте `sed -i` по номерам строк и `cat >>` в классы; правьте файлы инструментом редактирования. Тест, который пишет на диск (например, `lang/*.php`), работает во временной папке, которая удаляется после теста.
- CORE-32 [target] Отчёт о покрытии: в конце задачи приведи покрытие изменённых файлов до и после, вывод команды и итоговый процент. Если драйвера покрытия нет, скажи об этом явно, число не выдумывай (CORE-6, CORE-19).
