# StreamTube — YouTube Clone (Frontend Demo)

Frontend-only **YouTube clone** prototype for video sharing platforms. Built to showcase the planned full application for a 1–3 month part-time build.

## Features

### Video Browsing
- Home feed with category filters (Music, Gaming, Tech, Education, Vlogs, Live)
- Search across titles and channels
- Trending page sorted by views
- Subscriptions feed

### Video Playback
- Watch page with player UI, progress bar, and live badge
- Like, dislike, share, and save actions
- Subscribe to channels
- Comments section
- Related videos sidebar

### Upload
- Drag-and-drop upload zone (UI)
- Title, description, and category form
- Publish flow adds video to feed

### User & Channel
- Sign in / sign up
- Creator channel page with banner, avatar, and video grid
- Library placeholder

## Demo Login

| Email | Password |
|-------|----------|
| creator@streamtube.com | demo123 |

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

```bash
npm run build
npm run preview
```

## Production Stack (Suggested)

| Layer | Technology |
|-------|------------|
| Frontend | Next.js / React |
| Video storage | AWS S3 / Cloudflare R2 |
| Transcoding | FFmpeg / Mux |
| CDN | CloudFront |
| Auth & DB | Supabase / PostgreSQL |
| Search | Elasticsearch / Algolia |

## MVP Timeline

**1–3 months part-time:**
1. Auth, profiles, and channels
2. Video upload and transcoding pipeline
3. Playback with adaptive streaming (HLS)
4. Comments, likes, subscriptions
5. Search and recommendations
6. Admin moderation dashboard

## License

Private — demo prototype for YouTube clone proposal.
