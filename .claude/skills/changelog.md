# Changelog

Maintain the CHANGELOG.md file in the project root.

## Usage

Invoke this skill before merging changes to update the changelog with recent work.

## What it does

1. Checks if `CHANGELOG.md` exists in the project root
2. If it doesn't exist, creates it by examining git commits
3. Updates the changelog with new entries under the "Unreleased" section
4. Organizes changes by date with the following categories:
   - Added - New features
   - Changed - Changes to existing functionality
   - Deprecated - Soon-to-be removed features
   - Removed - Removed features
   - Fixed - Bug fixes
   - Security - Security vulnerability fixes

## How to invoke

```
/changelog
```

or

```
Skill: changelog
```

## Format

The changelog follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) format:
- Date-based headings (## [VERSION] - YYYY-MM-DD)
- Categorized changes under each date
- Clear, concise descriptions of changes
- Links to related issues or commits when applicable
