# Aftertide

**[Play in your browser](https://dennis-nmlee.github.io/aftertide/)**

On the morning of her last survey, a Hong Kong hydrographer hears her missing sister speak through the hull of a boat. Somewhere below Victoria Harbour, a ferry is still taking passengers.

Aftertide is an original, English-language puzzle adventure for a phone, tablet or desktop. No account, download, advertising, payment or timer. The first chart teaches a single gesture.

## Make a sounding

Draw from the pulse through each diamond and end at the double ring. Tap an adjacent point or drag a path. Slide back to undo. Collect an optional pearl to hear a passenger. Gold and blue markers live on different charts. Switching to the reflected chart changes where your line runs under your hand. A dashed marker tells you to switch.

There are two signals per chapter. Who gets your chart changes the next chapter's scene and both of its puzzles. Twelve recovered passenger voices earn a vote. A majority of eleven signed sheets determines who can decide the fate of the crossing.

On a keyboard use the arrow keys to move, Space to flip, Backspace to undo and H for help with a route. The field book opens the crew, records, paintings, optional expert surveys and ending collection. Revisit any signed choice on the active route and swap back to the previous voyage. Progress is stored in this browser on this device. Clearing site data erases it.

## Game design

| System | In play |
| --- | --- |
| 01 · Trace | A single non-crossing stroke moves the pulse. |
| 02 · Reflection | Five transformations link the two coordinate systems. |
| 03 · Chart switching | Tune the correct side of the harbour to collect a marker. |
| 04 · Route planning | Leave a way to the receiver around rocks and reefs. |
| 05 · Sequence | Numbered stations demand a precise order. |
| 06 · Move budget | Some passages require an exact number of moves. |
| 07 · Tide gates | Read four upcoming phases to time a crossing. |
| 08 · Optional detours | Each story chart carries a recoverable passenger account. |
| 09 · Optimisation | Ordinary crossings and pearl routes have separate records. |
| 10 · Branching | Each of two choices changes the incoming route. |
| 11 · Custody | A majority of signed sheets gives one group control. |
| 12 · Quorum | Recovered testimony changes who has a vote. |
| 13 · Exploration | Unlock a field book of 144 maritime illustrations. |
| 14 · Mastery | Twelve optional expert charts extend the campaign. |
| 15 · Rewind | Revisit decisions, preserve collections and find eight endings. |

The feedback and replay systems include the animated trace, a live reflected preview, marker confirmations, optional sonar sounds, immediate undo, dead-end detection, two kinds of hint, personal bests, recovered testimony, chapter galleries, expert unlocks and ending clues. There are no streak penalties or paid shortcuts.

## Production notes

- 12 chapters, 24 story charts per run, 46 story layouts across the two incoming routes, and 12 independent expert charts.
- 108 painted scene panels in 12 nine-frame sheets, eight illustrated endings and one cover. The spare compass panel on the last sheet is excluded. The 144 individually drawn vector plates are generated on demand. Total 261 distinct illustrations excluding boards, icons and interface states.
- Original AI-assisted artwork and fiction. Harbour ambience and sonar effect created with Sound. DM Sans and Cormorant Garamond are supplied with their respective SIL Open Font Licenses.
- The hydrographic observations, routes and incidents are fictional. This game cannot be used for navigation.

## Run and test

Serve the repository root as static files. The game has no runtime dependencies or external content requests. The main scripts are game.js for the interface and saves, engine.js for route validation and search, story.js for the narrative, and plates.js for the illustrated field book.

~~~sh
python3 -m http.server 8000
node check-engine.cjs
node check-story.cjs
node check-plates.cjs
~~~

The [browser test page](qa.html) uses an isolated test save. Its optional story check reveals spoilers and exercises the public controls through all branches, with viewports from compact phone to desktop. The pixel comparison option for check-plates.cjs requires Sharp. The default tests require only Node.

