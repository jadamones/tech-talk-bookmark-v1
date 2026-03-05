---
allowed-tools: Bash, Read, Glob, Grep
argument-hint: <worktree-name>
description: Verify nothing was lost or broken during a worktree rebase (project)
---

Verify that a worktree rebase completed successfully without losing changes or breaking functionality.

## Steps

1. First, verify the worktree exists:
```powershell
git worktree list
```

2. Navigate to the worktree and check current status:
```powershell
cd .worktrees\$ARGUMENTS; git status; git log --oneline -3
```

3. Get the commit message and list of files that should have been preserved:
```powershell
cd .worktrees\$ARGUMENTS; git show --stat HEAD
```

4. Compare the worktree's unique changes against main to verify feature is intact:
```powershell
cd .worktrees\$ARGUMENTS; git diff main...HEAD --stat
```

5. Check for common rebase issues:
   - Look for conflict markers that may have been accidentally committed:
   ```powershell
   cd .worktrees\$ARGUMENTS; git grep -E "<<<<<<< HEAD|>>>>>>> |=======" -- "*.py" "*.html" "*.md" "*.json"
   ```
   (If no results, that's good - no conflict markers found)

6. Verify Python syntax is valid for all changed Python files:
```powershell
cd .worktrees\$ARGUMENTS; git diff main...HEAD --name-only -- "*.py" | ForEach-Object { python -m py_compile $_ }
```

7. Check that key imports are still valid (no missing modules from rebase):
   - Identify the main package/module from pyproject.toml or setup.py
   - Test importing it: `python -c "import <package_name>; print('Import OK')"`
   - Skip if not a Python project

8. Run tests if they exist:
```powershell
cd .worktrees\$ARGUMENTS; python -m pytest tests/ -v --tb=short 2>&1 | Select-Object -First 50
```
(Skip if no tests directory)

9. Report summary:
   - Number of files changed in this branch vs main
   - Any issues found (conflict markers, syntax errors, test failures)
   - Recommendation: safe to continue or needs investigation
