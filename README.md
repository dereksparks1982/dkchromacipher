# DK ChromaCipher

**Where art becomes language.** | DK Softworks | v0.2.0 · Scribe

[Русская версия](README.ru.md)

ChromaCipher is a visual language project. Visible colour, geometry and position constitute the message, rather than hidden pixel bits or metadata.

CCC-1 implements four triangular faces per tile, four colours and a positional alphabet. ChromaCanvas generates SVG artwork; ChromaReader decodes visible polygon geometry back into Unicode text. English, Russian and other languages work offline.

## Try it

Open [studio/index.html](studio/index.html) locally in a modern browser after cloning or downloading the repository. Compose artwork, choose one of three palettes, inspect coordinates, and save SVG or PNG. Open original SVG files to recover text. No browser server is required.

[Palette and coordinate guide](specs/scribe.md).

### Command line

Node.js 18+ is required for this development prototype. No npm packages, accounts or network services.

```sh
node cli.cjs encode message.txt artwork.svg
node cli.cjs decode artwork.svg recovered.txt
node tests/test.cjs
```

[Specification](specs/ccc-1.md) · [Roadmap](ROADMAP.md) · [Sample artwork](examples/foundation.svg)

The public CCC-1 mapping provides no confidentiality. The integrity checksum detects accidental errors, not malicious changes. Printing and camera recognition are future work. Distribution terms are pending owner approval.
