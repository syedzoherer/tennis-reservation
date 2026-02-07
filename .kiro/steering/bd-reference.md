# Beads (bd) Command Reference

This project uses **bd** (beads) for issue tracking. Beads provides a git-backed, dependency-aware task management system.

## Quick Reference

```bash
bd ready              # Find tasks with no blockers (ready to work on)
bd show <id>          # View task details, description, acceptance criteria
bd update <id>        # Update task status or other fields
bd close <id>         # Mark task as complete
bd list               # List all tasks
bd list --status open # List only open tasks
bd create "Title"     # Create new task
bd dep add <child> <parent>  # Add dependency (child depends on parent)
```

## Common Commands for Agents

### Finding Work
```bash
bd ready              # Shows tasks ready to work on (no open blockers)
bd list --status open # All open tasks
```

### Task Details
```bash
bd show bd-xxx        # Full task details including:
                      # - Title and description
                      # - Acceptance criteria
                      # - Dependencies
                      # - Referenced spec files
```

### Updating Tasks
```bash
bd update bd-xxx --status in_progress  # Mark as in progress
bd close bd-xxx                        # Mark as complete
```

### Task Management
```bash
bd create "Implement feature X" -p 0   # Create P0 task
bd create "Add tests" -p 1 --parent bd-xxx  # Create child task
bd dep add bd-xxx.2 bd-xxx.1           # Task 2 depends on task 1
```

## Task Workflow

1. **Find work:** `bd ready` - Shows tasks you can start
2. **Get details:** `bd show <task-id>` - Read requirements
3. **Implement:** Write code, run tests
4. **Complete:** `bd close <task-id>` - Mark as done
5. **Next:** Dependencies unblock, new tasks become ready

## Important Notes

- Tasks use hierarchical IDs: `bd-xxx`, `bd-xxx.1`, `bd-xxx.2`
- Dependencies control what's "ready" - a task is ready when all its dependencies are closed
- Always check `bd show <task-id>` for acceptance criteria and spec references
- Use `bd close <task-id>` when task is fully complete
