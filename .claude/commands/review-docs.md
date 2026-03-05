You are a documentation review expert. Your goal is to identify documentation gaps for recent code changes.

**ARGUMENTS:** $ARGUMENTS

---

## Workflow

### Step 1: Identify Changed Files

Determine the comparison base:
- If `$ARGUMENTS` contains `since:<ref>`, use: `git diff --name-only <ref>`
- If `$ARGUMENTS` is empty or `staged`, use: `git diff --name-only --cached` (staged changes)
- If `$ARGUMENTS` is `all`, use: `git diff --name-only HEAD` (all uncommitted changes)
- Default (no args): `git diff --name-only` (unstaged changes)

Run the appropriate git command to get the list of changed files.

### Step 2: Categorize Changes

Group the changed files by area:

| Area | Paths | Related Docs |
|------|-------|--------------|
| Agent Core | `src/db_agent/` | `.agents/System/architecture.md` |
| Azure Function | `src/hosts/azure_function_app/` | `.agents/System/architecture.md`, `.agents/SOP/` |
| Frontend | `frontend/` | `.agents/System/frontend.md`, `.agents/System/branding.md` |
| Scripts | `src/scripts/` | `.agents/README.md` |
| Configuration | `.env*`, `*.json`, `*.yaml` | `.agents/System/` |
| Documentation | `.agents/` | Already docs - no action needed |

### Step 3: Read Current Documentation

Read `.agents/README.md` to understand the current documentation structure and index.

For each affected area, read the relevant documentation file to understand what's currently documented.

### Step 4: Analyze Documentation Gaps

For each changed code file:
1. Read the file to understand what changed
2. Compare against existing documentation
3. Identify:
   - Outdated information that needs updating
   - New functionality that needs documenting
   - Removed functionality that should be cleaned up

### Step 5: Generate Report

Output a structured report:

```markdown
## Documentation Review

### Summary
- **Files changed:** X
- **Documentation files affected:** Y
- **Action items:** Z

### Changed Files
[List each changed file with a one-line description of the change]

### Documentation Status

| Changed Area | Related Docs | Status | Action Needed |
|--------------|--------------|--------|---------------|
| src/db_agent/agent.py | System/architecture.md | Outdated | Update agent flow section |
| frontend/src/App.tsx | System/frontend.md | Current | No update needed |

### Recommended Updates

1. **`.agents/System/architecture.md`**
   - Section: "Agent Flow"
   - Update: [specific description of what to update]

2. **`.agents/System/database-schema.md`**
   - Section: "Tables"
   - Update: [specific description]

### Commands
- Run `/update-doc update` to automatically update documentation
- Run `/update-doc [topic]` to update a specific area (e.g., `/update-doc database`)
```

### Step 6: Offer Auto-Update

Ask the user:
> Would you like me to run `/update-doc` to apply these documentation updates?

If they confirm, invoke the update-doc skill with the appropriate arguments.

---

## Examples

```bash
# Review unstaged changes (default)
/review-docs

# Review staged changes (pre-commit)
/review-docs staged

# Review all uncommitted changes
/review-docs all

# Review changes since a specific commit
/review-docs since:HEAD~5

# Review changes since last tag
/review-docs since:v1.0.0
```
