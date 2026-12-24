# PassUp architecture
Plain HTML/CSS/JS, no framework. Load order: content, app, more, last, gaps, up, fin.

States (Impostor): categories -> setup -> reveal -> discuss -> overtime -> vote (tie: revote) -> win check -> next round or result.
Speak It Out Loud First: options -> spin -> claim -> scoreboard.
Anti-repeat bag: draw(deck) picks unused IDs, then starts a new cycle.
Audio/haptics: beep() uses the chosen click pack when called without a pitch; buzz() wraps vibrate.

## Data
game: [name, start(), minPlayers, howTo]
deck: DECKS[key] = [string]; history: used[key] = [id]
players: [string]; auto nicknames: [string]; night tally: {name: wins}
settings: {theme, sound, vol, click, spicy, packs: {name: "a|b"}, on: [name], imp, maf, wolf}
backup: {app: "PassUp", players, used, cfg}
