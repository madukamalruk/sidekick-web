# Sidekick website design

The website extends Sidekick’s Design System v2. The original Warm Paper and Forest Ink colors, True Neutral dark theme, app mark, assets, and fonts establish the visual identity. Inter leads the text system, with Noto Sans Sinhala for Sinhala content and tabular figures for the demo metrics.

## Layout

The first desktop viewport pairs the product introduction and distribution links with a working sample phone on a graph-paper stage. The display keeps the 390 × 844 proportions of a 6.1-inch iPhone, with a docked tab bar and a scrolling content area. The phone moves below the introduction on mobile. A short trust strip leads into the feature panels, the three-step storage and integration explanation, and the maker and support sections.

The policy routes use a shared narrow reading column and an English/Sinhala switch. Print styles show the selected text with high-contrast ink and remove navigation and controls.

## Interaction

- The sample phone and feature sections support keyboard-controlled tabs. Privacy Blur cross-fades the sample data and masks in place. Masked values are hidden from the accessibility tree.
- Exam and bank cards use the original SVG textures, punched notches, a dashed perforation, and feedback after copying. If clipboard access fails, the sample is available in the status text.
- The theme follows the system until the visitor selects a mode. Pointer press uses a 0.97 scale. Reveals use opacity and small translations. Reduced-motion mode removes animation and moving hover states.

## Asset provenance

The app marks, glyphs, textures, and favicon/manifest PNGs are the original files from the Sidekick app’s assets. The website uses `Inter.woff` alongside the official variable `NotoSansSinhala.woff2` (v36, Open Font License) so Sinhala OpenType conjuncts, kombuva, and weights `100–900` render cleanly at `letter-spacing: 0`. The maker slot displays the supplied initials until `src/assets/maker-photo.jpg` is added. All phone data is synthetic.
