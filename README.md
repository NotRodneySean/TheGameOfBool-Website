# Bool — buildable web project (Step 4)

This is the existing game converted to a Vite project. It is NOT an Android project or a signed Google Play upload. Capacitor is the next step.

## Run

1. Install Node.js 22.12 or newer (Node 24 LTS is also suitable).
2. Extract the ZIP. Open a terminal in the `bool-web` folder containing `package.json`.
3. Run:

```sh
npm install
npm run dev
```

4. Open the local address Vite prints, usually http://localhost:5173.

Internet is needed for the first npm install and online multiplayer. CSS, fonts and game libraries are bundled locally after building; local play does not need their CDNs at runtime.

## Build and preview

```sh
npm run build
npm run preview
```

Open the preview address printed in the terminal. The production web files are in `dist/`. Upload the CONTENTS of `dist/` to your static web host, not the source index.html. Do not open source or built HTML with file://; use Vite or a web server.

For later Capacitor setup, set `webDir` to `dist`. The project intentionally contains no Capacitor config or Android folder yet.

## Files

- `index.html`: app mount, Instructions template and module entry.
- `src/main.js`: existing Preact/HTM game code with npm imports.
- `src/styles.css`: existing styles, including the animated grid and logo.
- `public/`: put local images or other unchanged assets here; Vite copies these into dist.
- `.env`: existing PUBLIC Supabase configuration, prefilled from your uploaded HTML.
- `.env.example`: placeholder configuration.
- `vite.config.js`: build settings, including relative asset URLs for later packaging.

## Supabase

The existing public project URL and publishable key are preserved in `.env`; no credentials need to be re-entered. Files starting with a dot may be hidden in your file manager. If missing, copy `.env.example` to `.env` and enter your public values. Restart Vite after changing environment variables.

VITE_ values are included in the client bundle. Environment variables do NOT make these values secret. Never enter a service_role or secret key here. Existing database migrations remain required; this update does not change Supabase or include a replacement schema.

## Preserved and changed

Based on the latest actual uploaded index.html from this conversation (78,532 bytes), retaining welcome modal, shuffled board entrance, animated background, names, match records, starting-player rules, and mobile/desktop panels.

- Replaced CDN globals with imported npm packages.
- Removed CDN script/style links and Google Fonts network requests.
- Preserved the uploaded Space Mono 700 logo font, rather than switching it to Chakra Petch. Inter is bundled as a variable font, including italic.
- Split inline CSS and JavaScript without changing gameplay.
- Carried forward the last Instructions fix: View result is hidden while panels/Match Record are open and sits below panel overlays.
- No Android-specific invite-link, back-button, lifecycle or native-sharing changes yet. Those belong to the Capacitor conversion.

The printable rules PDF remains an external link. Supabase remains external by design. Desktop testing at localhost is straightforward; physical-phone multiplayer needs a reachable URL. A localhost invite cannot be shared with another device. HTTPS is recommended for hosted phone tests, since the current game uses secure-browser APIs such as random UUIDs and clipboard access.

## Validation and limitations

JavaScript module syntax and configuration syntax were checked with Node. Verified that the HTML uses one module entry, retains its instruction canvases and no longer includes CDN assets. Dependency installation, a Vite production build, live browser rendering and Supabase multiplayer were NOT executed in the generation environment (no network/package download available). Run npm install and npm run build before treating this as a verified build.

No lockfile is fabricated. npm install generates package-lock.json; retain it in version control after a successful install for reproducible future installs.

## Test before Android packaging

- Both board sizes and local win/tie/rematch flows.
- Online create/join from two browser profiles and a public HTTPS URL.
- Optional names, match records, loser starts, and refresh recovery.
- Instructions after a dismissed result; X must stay accessible.
- Mobile waiting-controls behavior and desktop footer buttons.
- Offline local play in the built preview after libraries have been bundled.
