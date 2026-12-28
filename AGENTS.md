# Agent Instructions

## Project: Pomofly
Pomodoro timer app with task management. Built with Next.js 14, Firebase, shadcn/ui.

**See [CLAUDE.md](./CLAUDE.md) for the stack, commands, code conventions, and working rules.**

## Quick Start
```bash
yarn dev          # Dev server
yarn build        # Build
yarn test         # Tests
```

## Where work is tracked
Tasks and the project brief live in Notion (Personal OS). See the Task Tracking section in CLAUDE.md. GitHub issues are not used to track or hand off work.

## Finishing a session

1. Run the quality gates if code changed: `yarn lint`, `yarn test`, and `yarn build`.
2. Commit on your task branch and push it. Never commit or push to `main`.
3. Open a pull request against `main`, or update the existing one. Do not merge it: a merge to `main` deploys to production, and Arief approves every merge.
4. Write the handoff on the Notion task: what was done, the PR link, test results, and open questions.
5. Leave nothing stranded locally. Work that is not pushed and linked from the task does not exist for the next role.
6. Stop any dev server or test process you started.
