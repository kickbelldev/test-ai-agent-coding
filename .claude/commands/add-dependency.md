---
argument-hint: [dependency-name]
description: Add dependency that is useful in this project
---

Add a new dependency to the project.

DON'T IMPLEMENT DIRECTLY. MUST DELEGATE TO SUBAGENTS.

allowed sub-agent list:

- project-context-analyzer
- astro-expert

then after complete task, if necessary invoke project-context-writer agent.

Dependency likes: $ARGUMENTS