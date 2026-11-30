# Roadmap

## Founding requirements

- Visible artwork constitutes the encoded message, not metadata or invisible pixel bits.
- Public mode remains available for artistic writing and puzzles.
- Protected mode must require a private key to recover plaintext even when the format and source code are public.
- Confidentiality and authentication must rely on established reviewed cryptographic primitives, not secret geometric rules.
- Offline operation, English and Russian, backwards compatibility and explicit tests at each milestone.

## Institutional track

- 0.3.1: internal reference collection, bilingual exhibition, provenance catalog, preservation and interpretation standard, catalog regression checks (implemented).
- 0.3.2: bilingual historical exhibit with five documented sources, three public art-appreciation activities and navigation (implemented).
- Next: visual accessibility audit, printed exhibition validation and curator-facing exhibition materials.
- Institutional work does not include development of covert communication capabilities. Existing protected-mode proposals remain historical plans, unimplemented and outside this track.

| Version | Name | Deliverable / acceptance |
|---|---|---|
| 0.1.0 | Foundation | Implemented: visible coordinate alphabet, canonical SVG, decoder and tests |
| 0.2.0 | Scribe | Implemented: offline browser composer, palettes, coordinates, SVG/PNG export; browser validation pending |
| 0.3.0 | Architect | First increment implemented: mixed polygons, three widths, two new compositions, legacy compatibility. Remaining: compound symbols, print calibration and browser validation |
| 0.4.0 | Sentinel | Define protected/public mode separation, independent key lifecycle, explicit threat model, error correction and testable format framing |
| 0.5.0 | Sovereign | Standard authenticated encryption using reviewed library APIs and documented key handling. Require correct-key, wrong-key, corruption, randomness and no-plaintext tests. Independent review before confidentiality claims |
| 0.6.0 | Studio | Packaged offline desktop application, bilingual UI, key import/export and mode indicators |
| 0.7.0 | Reader | Raster and photo recognition, print calibration, perspective correction and quantified tolerance tests |
| 1.0.0 | Release | Verified compatibility, accessibility, packaging and security review |

Do not market visual complexity as military-grade encryption. A checksum is not authentication. Private keys must never be committed or exported with protected artwork. Protected mode does not exist in 0.3.0.
