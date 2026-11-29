# Scribe / CCC-1 palette extension

The visual grammar and payload remain CCC-1. Three disjoint palettes encode the same four digits:

| Digit | Classic | Enamel | Mineral |
|---|---|---|---|
| 0 | #a8243b | #771b29 | #272727 |
| 1 | #eee8da | #f4d8a6 | #fafafa |
| 2 | #204b83 | #112d45 | #cc79a7 |
| 3 | #bc9954 | #56a6a0 | #0072b2 |

The reader identifies the palette directly from visible face colors and rejects mixed palettes. The classic artwork is unchanged. The palette is public, not a key.

Open studio/index.html locally in a modern browser. Compose or open canonical SVG. Inspect any tile by clicking it or entering A1–P(row count). The inspector shows four digit values, arithmetic value, decoded byte and role. A1 and B1 both decode to the format byte 67 although their unadjusted values are 67 and 68. M1 starts the actual UTF-8 message. A multibyte character may span multiple tiles.

Export canonical SVG for recovery; PNG is presentation-only in this version and is limited to 8192 pixels on the long edge. Browser UI, canvas rendering and physical reproduction require end-to-end testing. Palette accessibility has not been clinically validated. No private key or cryptographic security is implemented.
