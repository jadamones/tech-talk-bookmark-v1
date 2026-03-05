# Architecture

Bookmark Manager is a web application for organizing, tagging, and searching web bookmarks. The project is in its initial setup phase with no application code yet implemented.

## Related Documentation
- [README](../README.md) - Quick start and doc index

---

## System Diagram

```
TBD - No application code exists yet.

Planned:
+----------+     +-----------+     +-----------+
|  Browser |---->|  Frontend |---->|  Backend  |
|  (User)  |<----|  (UI)     |<----|  (API)    |
+----------+     +-----------+     +-----------+
                                        |
                                   +-----------+
                                   |  Storage  |
                                   +-----------+
```

## Tech Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Frontend  | TBD        | User interface |
| Backend   | TBD        | API / business logic |
| Storage   | TBD        | Bookmark persistence |

## Repository Structure

```
C:\Dev\tech-talk_3-5\
├── .agents/           # Project documentation
│   ├── System/        # Architecture, schema, integrations
│   ├── SOP/           # Step-by-step procedures
│   └── Tasks/         # Feature PRDs & implementation plans
├── .claude/           # Claude Code commands & scripts
├── .gitignore         # Git ignore rules
└── CLAUDE.md          # Project context for Claude Code
```

No application source code exists yet. The planned structure from CLAUDE.md:

```
/src          - Source code
/src/css      - Stylesheets
/src/js       - JavaScript files
/public       - Static assets
/tests        - Test files
```

## Key Features (Planned)

- Add, edit, and delete bookmarks
- Organize bookmarks with folders/tags
- Search and filter bookmarks
- Import/export bookmarks

## Environment Variables

None configured yet.

## API Contracts

None defined yet.
