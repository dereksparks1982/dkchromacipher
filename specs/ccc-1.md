# CCC-1 (version 1)

## Visual grammar

Each square has four triangular faces, sharing its center. Read north, east, south, west. Each face is a base-four digit:

| Colour | RGB | Digit |
|---|---|---:|
| Crimson | #a8243b | 0 |
| Ivory | #eee8da | 1 |
| Royal blue | #204b83 | 2 |
| Gold | #bc9954 | 3 |

The four digits represent an integer V = 64N + 16E + 4S + W. There are 256 possible arrangements. Read the grid from the top left, in rows of 16 tiles. Tile index i starts at 0. Its decoded byte is (V - i) modulo 256. Thus the same colour pattern means a different byte at different positions. In the Battleship notation, A1 is index 0, B1 is 1, A2 is 16.

For example, at A1 the digits 1,0,0,3 produce 67 (C). At B1 the digits 1,0,1,0 produce 68, which after subtracting position 1 again gives 67 (C).

## Message layout

First four decoded bytes: 67,67,67,1 (format marker).
Next four: unsigned big-endian UTF-8 byte length.
Next four: unsigned big-endian FNV-1a 32-bit checksum of the UTF-8 bytes.
Remaining bytes: UTF-8 message, followed by zero padding to a full row.
Maximum payload 16384 bytes. No text normalization is performed.

For manual interpretation use the table, arithmetic and a UTF-8 character table; English ASCII letters map directly and Russian letters use multi-byte sequences. The checksum uses initial value 2166136261, XOR with each byte then multiplication by 16777619 modulo 2^32.

## Canonical SVG

16 columns, each tile 32 units square. No margin. The SVG viewBox is 0 0 512 (rows times 32). Each face is an opaque polygon with the three vertices in the encoder-defined order and one palette fill. Face order in the SVG file does not matter. The reference parser accepts only canonical face coordinates and markup; generic SVG transformations and re-export are not supported yet. It never executes SVG markup.

No message metadata, scripts, text or hidden pixel values are required. The format marker, length and checksum are visible encoded tiles too.

## Security

This is a public visual encoding, not a secure cipher. No private key, concealment guarantee or authentication is provided. FNV-1a is a non-cryptographic error check. Physical reproduction is theoretically possible but camera/print recovery has not been validated.
