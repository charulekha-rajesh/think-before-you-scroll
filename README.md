# Digital Literacy Project

A website for my digital literacy project.

## Files
- `index.html`: the page itself
- `style.css`: how it looks
- `script.js`: anything interactive (reel captions, usernames and comments are in the `REELS` list at the top)
- `videos/`: the reel videos (`reel1.mp4` to `reel4.mp4`). On the live site they're loaded through jsDelivr, pinned to one commit. After changing a video, push it, then update `VIDEO_COMMIT` at the top of `script.js` to that commit's ID and push again.

## How to view it
Double-click `index.html` to open it in your browser. Refresh the browser after each change.

## Using the reels
- Scroll (or swipe) up and down. After the last reel it loops back to the first, and back up from the first goes to the last.
- Tap a reel to pause or play it. Double-tap to like it.
- The speaker button in the top-right corner turns sound on or off.
- On a laptop: arrow keys move between reels, Space pauses, M mutes, L likes.
