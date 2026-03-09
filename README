# Git AI Worklog

This CLI tool generates a human-readable development report from a Git repository. It examines commit history and creates a daily timeline of work activities using a local LLM.

The aim is to turn cluttered commit logs into a clear worklog or monthly report that explains what was accomplished during development.

---

# Features

- Generate daily development summaries from commit history
- Produce human-readable activity reports
- Works offline using a local LLM
- Simple CLI interface
- Output as a Markdown report
- (Upcoming) Supports time filtering (weekly/monthly)
- (Upcoming) Optional analysis of modified files for better summaries

Example output:

| Date       | Activity                                                               |
| ---------- | ---------------------------------------------------------------------- |
| 2026-03-05 | Implemented authentication middleware and improved session management. |
| 2026-03-04 | Refactored API routes and improved backend structure.                  |
| 2026-03-03 | Fixed state management issues in the frontend store.                   |

---

# How it works

The tool processes the repository history in several steps:

```
git log
   ↓
commit parsing
   ↓
group commits by date
   ↓
LLM summarization
   ↓
markdown report
```

Pipeline overview:

1. Extract commit history using `git log`
2. Parse commit messages and metadata
3. Group commits by date
4. Generate a summary for each group using a local LLM
5. Produce a final Markdown report

---

# Installation

## Requirements

- Node.js ≥ 18
- Git
- Local LLM runtime

Recommended model:

- Phi-3 Mini

---

## Install dependencies

```
npm install
```

---

# Usage

Run this tool inside a Git repository.

```
node src/index.js
```

Example:

```
node src/index.js --since "1 month ago"
```

Output:

```
summary.md
summary.pdf
```

---

# Command line options (not yet implemented)

| Option      | Description                 |
| ----------- | --------------------------- |
| `--since`   | Start date for log analysis |
| `--until`   | End date                    |
| `--weekly`  | Generate weekly summaries   |
| `--monthly` | Generate monthly summaries  |
| `--output`  | Output file path            |

Example:

```
node src/index.js --since "2026-03-01" --until "2026-03-31"
```

---

# Example Git log format

The tool gets commits using:

```
git log --pretty=format:'%h|%ad|%s' --date=short
```

Example input:

```
a1b2c3|2026-03-05|add auth middleware
d4e5f6|2026-03-05|fix zustand reducer
g7h8i9|2026-03-04|refactor api routes
```

---

# Project structure

```
git-ai-worklog
│
├─ src
│
│  ├─ git
│  │  ├─ getLog.js
│  │  ├─ parseLog.js
│  │  └─ groupByDate.js
│
│  ├─ ai
│  │  ├─ model.js
│  │  └─ summarize.js
│
│  ├─ report
│  │  └─ generateReport.js
│
│  └─ index.js
│
├─ models
│
└─ README.md
```

---

# Roadmap

Planned improvements:

### v0.1

- Git log parser
- Daily summaries
- Markdown report generation

### v0.2

- Commit filtering
- File-change analysis
- Improved prompts

### v0.3

- Weekly and monthly summaries
- Multi-repository support

### v0.4

- Semantic clustering of commits
- Feature detection
- Automatic release notes

---

# Future features

Possible extensions:

- Add translation support
- Semantic grouping of commits by feature
- Automatic release notes generation
- Development activity analytics
- HTML or interactive timeline output
- Integration with GitHub and GitLab APIs

---

# Contributions

If you want to contribute to this project or you have an idea for a new feature, please open a pull request.

# License

MIT
