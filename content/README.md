# Blog automation

- `posts/YYYY-MM-DD-slug.md`, one file per post. It goes live on the date in its name/front matter (India time). Max 3 per day (the build fails otherwise).
- `topics.json`, backlog of topic ideas. Add your own; status `pending` gets picked up.
- `categories.json`, categories, disclaimers and call-to-action boxes.
- Daily publish: `.github/workflows/publish.yml` (06:00 IST). Weekly drafting: `.github/workflows/generate.yml` (needs repo secret `ANTHROPIC_API_KEY`).
- To stop a scheduled post: delete its file, or add `draft: true` to the front matter. To edit: edit the file before its date.
- Locally: `node scripts/build-blog.mjs`, `DRY_RUN=1 node scripts/generate-posts.mjs`.

# Web stories automation

- `stories/<slug>.json`, one file per web story (title, 15 page texts with a small scene each, an end page). It goes live on its `date` (India time), the same way blog posts do. Max 2 per day (the build fails otherwise).
- Each page is a scene written in a tiny language: a background (`meadow`, `pond`, `forest`, `bedroom`, `rain`, `craft`, `evening`), characters (`star`, `goose`, `bunny`, `fox`, `owl`, `frog`, `butterfly`, `turtle`), props (`flower`, `crayon`, `palette`, `rainbow`, `book`, `bed`, `postcard` ...) and effects (`sparkles:8`). The full list is at the top of `scripts/story-art.mjs`. The pictures are drawn automatically; nothing to upload.
- A page marked `"ring": true` shows the slow breathing ring. Text per page: 32 words at most, no em dashes.
- `web-stories.json`, the list of live stories. The publish job adds each story when it goes live, and the Web Stories page, home page section and both sitemaps are rebuilt from it. The five book stories were made by hand and are listed there too.
- Locally: `node scripts/build-web-stories.mjs --check` (validate everything), `TODAY=2026-12-10 STORY_OUT=/tmp/preview node scripts/build-web-stories.mjs` (draw them into a preview folder without touching the site).
- To stop a scheduled story: delete its file or add `"draft": true`. To change one before its date: edit its file.
