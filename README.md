# Mosatess Daily

**[Play today's puzzle](https://mosatessgames.github.io/daily/?src=github)** · [Mosatess Games](https://mosatessgames.github.io/?src=github)

Tap a corner to rotate nine tiles clockwise. The four corners overlap, so fixing one can spoil another. Can you match the mosaic in the fewest turns?

Everyone gets the same new board at midnight UTC. Play free on a phone or computer without an account. Tap the shapes button to tell the tiles apart by symbol.

[![A five-by-five mosaic with four corner arrows. Open this exact board and match the small target in four turns.](./_tests/daily-preview.png)](https://mosatessgames.github.io/daily/?day=2026-12-29&src=github)

[Try the four-turn puzzle pictured above](https://mosatessgames.github.io/daily/?day=2026-12-29&src=github)

## Maintaining the site

The studio catalog is at https://mosatessgames.github.io/ and /games/ links to it.
The playable puzzle lives at /daily/. Keep day and src parameters in share links.
This is a separate deployment of Mosatess Daily based on 7936fb5. The original
site still serves existing directory links, privacy pages and app-ads.txt.
Keep the puzzle generator identical across both sites so daily boards match.

Run node _tests/verify.mjs and node _tests/sources.mjs with Node 23+.
