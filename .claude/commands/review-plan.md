# Comprehensive Plan Review

You are performing a comprehensive review of an implementation plan file. This review runs three sequential checks to ensure the plan follows best practices.

**ARGUMENTS:** $ARGUMENTS

---

## Argument Handling

The argument should be a path to a plan file (e.g., `.agents/Tasks/my-feature.md`).

- If no argument provided, ask: "Which plan file would you like me to review? (e.g., `.agents/Tasks/feature-name.md`)"
- If argument is a file path, proceed with the review

---

## Review Process

Execute these three reviews **sequentially** (each must complete before starting the next). After each review, update the plan file with any fixes before proceeding to the next review.

---

### Phase 1: Context7 Best Practices Review

**Goal:** Verify code in the plan follows library/framework best practices using Context7 documentation.

**Steps:**

1. Read the plan file completely
2. Identify all technologies/libraries used in the code samples:
   - Entity Framework Core patterns (queries, SaveChanges, tracking)
   - System.Text.Json patterns (serialization, JsonDocument disposal)
   - ASP.NET Core patterns (controllers, middleware, DI)
   - React/TypeScript patterns (hooks, state management)
   - Any other libraries referenced

3. For each technology identified, use Context7 tools:
   ```
   1. Call resolve-library-id to get the library ID
   2. Call query-docs with specific questions about patterns used in the plan
   ```

4. Check code samples against best practices:
   - **EF Core:** AsNoTracking for read-only queries, proper SaveChangesAsync batching, correct async patterns
   - **System.Text.Json:** JsonDocument disposal with `using`, proper serialization options
   - **ASP.NET Core:** Correct DI patterns, middleware ordering, async controller actions
   - **React:** Hook dependencies, proper cleanup, memoization where needed

5. **Update the plan file** with any fixes found. Add comments explaining the best practice.

6. Output a summary:
   ```
   ## Phase 1: Context7 Best Practices Review

   **Libraries Checked:** [list]
   **Issues Found:** X
   **Issues Fixed:** Y

   ### Changes Made:
   - [description of each change]
   ```

---

### Phase 2: Code Simplifier Review

**Goal:** Ensure code samples are efficient, readable, and follow DRY principles.

**Steps:**

1. Launch the `code-simplifier:code-simplifier` agent with this prompt:
   ```
   Review the code samples in this plan file for:
   - Unnecessary complexity that can be simplified
   - Duplicate logic that should be extracted
   - Overly verbose patterns that have cleaner alternatives
   - Performance issues (N+1 queries, unnecessary allocations, etc.)
   - Dead code or unused variables

   Plan file: [path to plan file]

   For each issue found, provide:
   1. The problematic code
   2. The simplified/improved version
   3. Brief explanation of why it's better

   DO NOT change the plan file directly - just report findings.
   ```

2. Review the agent's findings

3. **Update the plan file** with approved simplifications

4. Output a summary:
   ```
   ## Phase 2: Code Simplifier Review

   **Code Blocks Analyzed:** X
   **Simplifications Made:** Y

   ### Changes Made:
   - [description of each simplification]
   ```

---

### Phase 3: Tenant Isolation Review

**Goal:** Ensure the plan follows Guardian's tenant isolation security patterns.

**Steps:**

1. Execute the `/tenant-isolation-review` command with the plan file as context:
   - Focus specifically on the code samples in the plan
   - Check for TenantId filtering in all database queries
   - Check for CanAccessTenant() authorization in controller endpoints
   - Check that audit logging includes TenantId
   - Check that no cross-tenant data access is possible

2. Review the findings from the tenant isolation review

3. **Update the plan file** with any security fixes

4. Output a summary:
   ```
   ## Phase 3: Tenant Isolation Review

   **Security Checks Performed:** X
   **Issues Found:** Y (Z critical, W warnings)
   **Issues Fixed:** Y

   ### Changes Made:
   - [description of each security fix]
   ```

---

## Final Report

After all three phases complete, output a consolidated report:

```markdown
# Plan Review Complete

**Plan File:** [path]
**Review Date:** [date]

## Summary

| Phase | Issues Found | Issues Fixed | Status |
|-------|--------------|--------------|--------|
| Context7 Best Practices | X | X | PASS/FAIL |
| Code Simplifier | X | X | PASS/FAIL |
| Tenant Isolation | X | X | PASS/FAIL |

## Overall Status: READY FOR IMPLEMENTATION / NEEDS ATTENTION

### All Changes Made:

#### Best Practices
- [list]

#### Simplifications
- [list]

#### Security Fixes
- [list]

### Remaining Concerns (if any):
- [list any issues that couldn't be auto-fixed]
```

---

## Important Notes

1. **Sequential execution is required** - Each phase may change the plan file, so subsequent phases must read the updated version

2. **Always update the plan file** - Don't just report issues; fix them in the plan

3. **Preserve plan structure** - Only modify code samples and add clarifying comments; don't restructure the plan

4. **Document all changes** - Add comments in the plan explaining why changes were made (e.g., "// EF Core best practice: use AsNoTracking for read-only queries")

5. **Ask for clarification** - If a code pattern is ambiguous and could be intentional, ask before changing it
