# Claude Code Skills

This directory contains custom skills for Claude Code to use when working on this project.

## Available Skills

### `/changelog`
Maintains the `CHANGELOG.md` file in the project root by examining git commits and organizing changes by date.

Invoke with:
```
/changelog
```

or

```
Skill: changelog
```

## Adding New Skills

To add a new skill:
1. Create a new markdown file in this directory
2. Name it descriptively (e.g., `feature-name.md`)
3. Include the following sections:
   - **# Skill Name** - Clear title
   - **## Usage** - How to invoke the skill
   - **## What it does** - Detailed description
   - **## How to invoke** - Command examples

## Skill Conventions

- Use lowercase filenames with hyphens for multi-word names
- Keep descriptions concise and clear
- Include examples where helpful
- Reference project-specific conventions when applicable
