# Sidekick website implementation plan

The maker approved local implementation and verification on December 3, 2026.

- [x] **Isolated project and safety.** Initialized a separate local Git repository on `sidekick-site`. Verified ignore rules for `.env`, preview output, and archives.
- [x] **Product home.** Reused the original assets, and checked all four pages at 390, 768, 1280, and 1440 px for horizontal overflow. Verified the mobile menu and release fallbacks.
- [x] **Interactive proof.** Verified five sample phone and feature tabs, keyboard switching, theme persistence, privacy masking, reduced motion, and clipboard contents for both cards.
- [x] **Policy routes and publishing files.** Verified the three English/Sinhala switches, print visibility, internal links, configured release link behavior, CSS assets, manifest, and sitemap.
- [x] **Local release checks.** Python build and JavaScript syntax checks passed. Local Chromium reported zero console errors. The built-in browser could not connect to the Windows loopback server.
- [ ] **Sites deployment.** Pending separate authorization for the source push, publication of maker details, and public audience.

## Direction

Lead with the app in use. Pair the Warm Paper canvas and a short editorial headline with a phone displaying a typical University of Moratuwa day. The privacy control changes the same figures in place, showing the value of the feature directly. Use the original textures and icon set to connect the hero, wallet cards, and feature guide to the source app.

## Release decisions

- Store links need a stable deployed origin. Local work uses relative navigation and a clearly identified origin setting for metadata generation.
- The app’s reset confirmation can require its current PIN. Document both confirmation steps and how to revoke Google access or remove user-owned files separately.
- A public Sites launch is needed for store-facing links. A private preview still supports design and behavior review.
