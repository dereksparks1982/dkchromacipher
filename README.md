# DK ChromaCipher

**Where art becomes language.** | DK Softworks | v0.3.2 · Architect

[Русская версия](README.ru.md)

ChromaCipher is a visual language project. Visible colour, geometry and position constitute the message, rather than hidden pixel bits or metadata.

CCC-1 implements four triangular faces per tile, four colours and a positional alphabet. ChromaCanvas generates SVG artwork; ChromaReader decodes visible polygon geometry back into Unicode text. English, Russian and other languages work offline.

## Reference collection

[View the public exhibition](collection/index.html) · [Catalog](collection/catalog.json) · [Institutional development standard](docs/institutional-standard.md). Four existing artworks, bilingual exhibition labels, published readings and provenance records. Independent project collection; no museum affiliation is claimed.

[Historical context](collection/history.html) · [Learning gallery](collection/learn.html). Documented historical comparisons and three public art-appreciation activities.

## Try it

Open [studio/index.html](studio/index.html) locally in a modern browser after cloning or downloading the repository. Compose artwork, choose one of three palettes, two new mixed-polygon compositions or classic facets, and 8, 16 or 24 columns (classic remains 16), inspect coordinates, and save SVG or PNG. Open original SVG files to recover text. No browser server is required.

[Palette and coordinate guide](specs/scribe.md) · [Architect specification](specs/architect.md) · [Constructivist artwork](examples/architect-constructivist.svg) · [Stained glass artwork](examples/architect-stained.svg).

### Command line

Node.js 18+ is required for this development prototype. No npm packages, accounts or network services.

```sh
node cli.cjs encode message.txt artwork.svg
node cli.cjs decode artwork.svg recovered.txt
node tests/test.cjs
```

[Specification](specs/ccc-1.md) · [Roadmap](ROADMAP.md) · [Sample artwork](examples/foundation.svg)

The public CCC-1 and CCC-2 mappings provide no confidentiality. A separate private-key protected mode is a core roadmap requirement, not yet implemented. The integrity checksum detects accidental errors, not malicious changes. Printing and camera recognition are future work. Distribution terms are pending owner approval.
