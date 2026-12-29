# The Magical Card Collection

*All cards have their catches. Your pick for today?*

A website for a fictional collection of 22 fortune cards, each invented by the Dealer for his own amusement.

## Features

- A daily pick between two cards, with a 24-hour wait before the next
- History of past picks, with remarks from the Dealer
- One permanent lifetime pick
- Search and group filters
- Income calculator for all 22 cards
- A wiki page for every card (spoilers inside)
- Cards that flip into bank cards

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Colors and layout |
| `script.js` | Card data, lore and behavior |

## Run locally

No build step. Open `index.html` in a browser.

## Deployment

Hosted on Cloudflare Workers. `.assetsignore` keeps repository files out of the published site when the repository root is served.

## Data

Picks are saved only in your browser's local storage. Clearing site data resets them.
