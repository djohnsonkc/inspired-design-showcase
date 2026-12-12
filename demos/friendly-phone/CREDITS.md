# Credits

## Fonts (self-hosted, latin subset, downloaded from Google Fonts)

- **Atkinson Hyperlegible Next**: variable, weights 200 to 800. Used for all reading text and the entire phone interface.
- **Bricolage Grotesque**: variable (optical size, width, weight). Used for marketing display type only.

Both are listed on Google Fonts, which distributes them under the SIL Open Font License. *Not verified against the font files' own license metadata in this session.* The statement that Atkinson Hyperlegible was designed for low-vision readers comes from memory and is also unverified here.

## Icons

Drawn on a 24 px grid in one stroke style (`js/icons.js`). Several paths (phone, message, camera, image, backspace, send, switch camera, mic off, volume, video) are adapted from **Lucide** (lucide.dev), ISC License. *The license is cited from memory.*

## Imagery

- No photography is used. The people section contains a labeled placeholder describing the intended photograph.
- Contact "photos" are generated monogram tones.
- The camera viewfinder is a generated canvas scene (`drawScene` in `js/phone.js`).
- Family photos in the Photos demo are generated stand-in images (`drawPhoto` in `js/phone.js`) until real files are added to `assets/photos/`.
- Generic app icons and notifications in the "settle" scene are abstract shapes and invented copy; they depict no real product.

## Supplied imagery

The three owner photos in the people section (`assets/people/persona-*.jpg`) are cropped from the design mockup supplied by the project owner (AI-generated people, fictional).

## AI-generated people (pending)

Portrait and lifestyle slots expect AI-generated images of fictional people (`docs/image-prompts.md`). When they're added, record the generator and its terms here. No such images are included yet.

## Sample data

All names, numbers and messages are invented. Phone numbers use the 555-01xx range reserved for fiction.
