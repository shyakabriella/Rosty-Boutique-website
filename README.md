# Rosty Boutique Hotel website
Next.js + TypeScript + Tailwind CSS, statically generated. The finished site is the `out/` folder: plain HTML, CSS and images that any web server can serve. No Node server, database or admin login is needed.

IMPORTANT: before uploading, set the real domain (step 1). Until then the sitemap and share links use the placeholder www.example.com.

## 1. Put it live (technical team)
1. Run `./set-domain.sh https://yourdomain.com` on `out/` (updates sitemap, canonical links, share previews and image links), or rebuild with `NEXT_PUBLIC_SITE_URL=https://yourdomain.com npm run build`.
2. Upload the contents of `out/` to the web root, with HTTPS.
3. Pages are folders with an index.html (/rooms/, /events/ ...), so no rewrite rules are needed. Use `404.html` as the error page.
4. After launch, submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

## 2. Change content (no coding)
Everything editable is in `content/` as plain JSON:
- `rooms.json`: room names, number of rooms, price per night, photo, description
- `restaurant.json`: food and drinks (photo and title)
- `gallery.json`: gallery photos and captions
- `posts.json`: blog posts. Add an entry, for example
  `{ "title": "Our new menu", "date": "2026-12-01", "image": "ext1", "text": ["First paragraph.", "Second paragraph."] }`
  `image` is optional. Delete an entry to remove a post. The newest date shows first.

To remove an item, delete its block and keep the commas and quotes valid.
Photos: export as WebP, at most 1600 px wide (free tool: squoosh.app), save in `public/img/` with a name without spaces, and use that name (without .webp) in the JSON. To replace a photo, save the new file under the same name.
Then run `npm install` (first time only), `npm run build`, `./set-domain.sh https://yourdomain.com`, and upload `out/` again.

## 3. Page wording and brand files
Page text is in `app/*/page.tsx` (event hall: `app/events/page.tsx`). Logos and the brand sheet are in `brand/`.

Room totals, the lowest and highest price, the booking room list and `llms.txt` update automatically from `rooms.json`. A few sentences of wording name specific rooms (for example the Rooms section in `app/page.tsx`); reread them if you add or remove a room type.
