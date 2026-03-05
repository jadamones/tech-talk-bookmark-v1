---
allowed-tools: Bash, Read, Edit, Glob, Grep
argument-hint: <worktree-name>
description: Merge worktree branch into main, resolve conflicts, push to GitHub (project)
---

Merge a worktree branch into main and clean up.

## Steps

1. First, verify the worktree exists and get its status:
```powershell
git worktree list
```

2. Check for uncommitted changes in the worktree:
```powershell
cd .worktrees\$ARGUMENTS; git status
```

3. If there are uncommitted changes, commit them first (ask user for commit message if needed).

4. Switch to main repo and pull latest:
```powershell
git fetch origin; git pull origin main
```

5. Merge the worktree branch into main:
```powershell
git merge $ARGUMENTS
```

6. If there are merge conflicts:
   - List conflicted files with `git diff --name-only --diff-filter=U`
   - For each conflicted file, read it and resolve the conflict intelligently
   - Stage resolved files with `git add`
   - Complete the merge with `git commit`

7. Push to main:
```powershell
git push origin main
```

8. Ask user if they want to clean up the worktree. If yes:
```powershell
git worktree remove .worktrees\$ARGUMENTS; git branch -D $ARGUMENTS; git push origin --delete $ARGUMENTS
```

9. Report success and summary of what was merged.
