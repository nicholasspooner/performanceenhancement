---
published: false
---

# Performance Enhancement website

This repository serves https://performanceenhancement.com.au/ through GitHub Pages.
The site is static. Its entry point is `index.html`. Keep asset paths relative
so they work under `/performanceenhancement/`.

## Publish completed website changes automatically

When the site owner asks Codex to apply a website change, include publication
to `nicholasspooner/performanceenhancement` on `main` in the same task.
Keep drafts, proposals, previews and review-only work unpublished. Honour any
request to hold publication, work locally or use a separate branch.

1. Check the remote, fetch `origin/main` and inspect the working tree before
   editing. Start from the current site and preserve unrelated work.
2. Test the affected content and links. Check desktop and mobile layouts for
   visual changes. Review the diff and include only the requested files and
   assets. Keep private material, credentials and unrelated edits out of GitHub.
3. Use the connected GitHub app to commit the changes. For one text file use
   its current blob SHA when updating. For multiple files or binary assets,
   create blobs, build a tree based on the current main tree, and create one
   commit with that head as its parent. Update main only if the head still
   matches, with force disabled. If it moved, reconcile and retest first.
   An authenticated, fast-forward Git push is also suitable.
4. Fetch and fast-forward the local checkout when safe. Verify the commit and
   changed files on GitHub, then check the Pages deployment and the live site.
   Report the commit link and deployment result. If publication fails, keep
   the work intact and report the blocker. Never force-push.
