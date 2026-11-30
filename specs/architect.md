# Architect / CCC-2

CCC-2 retains the byte arithmetic, visible header, checksum and palettes of CCC-1, but its version byte is 2. Grid width is visible in the canvas: 8, 16 or 24 columns of 32 units. Classic mode remains exactly CCC-1 (16 columns).

Constructivist varies squares (northwest, northeast, southeast, southwest), trapezoidal bands (top to bottom), and off-center triangles (north, east, south, west), by (row+column) modulo 3. Stained varies two offset triangle patterns and bands by (2*row+column) modulo 3. First-tile geometry identifies the composition. Canonical vertices and face order are defined by faces() in src/chroma.js. The decoder recognizes geometry and palette from visible polygons and rejects unknown or duplicate faces. No metadata is required. The inspector displays numbered face order.

Changing style, width or palette preserves recovered text. Coordinates range A–H, A–P or A–X. Canonical SVG remains the only supported decoding input. PNG and physical reproduction remain unvalidated for recovery. Compound word symbols and print calibration remain open. Public encoding is not encryption.
