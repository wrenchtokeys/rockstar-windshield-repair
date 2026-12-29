# CLAUDE.md

Start with `README.md` for how this site works. This repo is public.

## Build log

Every push from this repo, and every build that never gets pushed, gets an entry in the owner's private
build log, `wrenchtokeys/build-log`.

- **When:** right after each push, on any branch. If a session built something and didn't push it,
  before the session ends. Don't wait to be told, and don't hold it for the owner's take: leave that open.
- **How:** follow that repo's `CLAUDE.md` (format, writing rules, what never goes in).
- **Where:** on the owner's Mac the clone is `~/build-log`. In a cloud session, add
  `wrenchtokeys/build-log` with push access first (`add_repo`), then clone it. Entries go straight to
  its `main`, even when this session has its own branch for this repo.
- **Never** commit log files or log text here. If the log can't be reached, put the finished entry in
  your last message under "Not in the build log yet".
