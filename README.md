# Suno 6.1 Pro Rap Prompt Generator

Local-first web application that turns rap lyrics (OHHLA-style or original) into ready-to-paste prompts for **Suno 6.1 Pro Custom Mode**.

Everything runs in the browser. No server, no accounts, no uploads.

## Features

- Detects likely subgenre (boom bap, trap, G-Funk, jazz-rap, hardcore, etc.) from lyric content
- Generates a strong Style prompt with production and (where appropriate) harmonic direction
- Structures lyrics with up to 7 verses, Pre-Chorus, Chorus, Bridge, and Outro tags
- One-click copy for Style, Lyrics, and Exclude fields
- Works offline once loaded

## How to Use

1. Open `index.html` in any modern browser (or host on GitHub Pages / any static host).
2. Paste your lyrics.
3. Click **Generate Prompts**.
4. Copy the three blocks into Suno 6.1 Pro Custom Mode:
   - Style Prompt → Style of Music
   - Lyrics + Directions → Lyrics
   - Suggested Exclude → Exclude Styles
5. Select the **v6.1** model.

### Tips

- Separate sections with blank lines for clean detection.
- Or use plain labels: `Pre-Chorus:`, `Chorus:`, `Verse 2:`, etc.
- Already-bracketed lyrics (`[Verse 1]`) are left untouched.

## Local Development

Just open `index.html`. No build step required.

## License

MIT
