# Iago Suárez personal website

This is just the code of my personal website

## Homepage design

The homepage uses a blue palette with Manrope sans-serif headings and body text.
Its sections live in `src/components/home/`, with publication and project content in
`src/data/home.js`, with navigation and social profiles in `src/data/profile.js`.
Shared section layouts and links live in `src/components/home/shared.js`.
Tailwind generates the homepage utilities using `tailwind.config.js`; its styles
are scoped to `.home-page` so the existing Bootstrap project pages are unaffected.
The palette and small Bootstrap compatibility reset are in `src/styles/home-theme.css`;
custom layout, interaction, and accessibility styles are in `src/styles/home.css`.
Fonts and icons are served locally from `src/fonts/`.
Images, PDFs, videos, the `/elsed` route, and its WebAssembly demo use the existing
project assets and GitHub Pages setup.

Run `npm install`, then `npm start` to develop, or `npm run build` to create the
production output in `build/`. Run `npm test -- --watchAll=false` for navigation,
routing, deferred video loading, playback, and reduced-motion tests. Compact spacing is set in
`src/styles/home.css`.

The hero uses `src/videos/hero.mp4` with `src/images/hero-poster.jpg` as its loading
and reduced-motion fallback. Playback is silent and loops automatically, with a
pause button. The 20.4 MB loop downloads at low priority after the page loads and
the browser is idle, then plays from a fully buffered local URL. The poster stays
visible during download or on failure; reduced-motion/data-saving preferences
avoid the video download. Source photos and reproduction scripts live in `gaussian-morph/`;
see its README to rebuild the final web video. Intermediate renders, model files,
and Python environments are not required to run the website or included in Git.

## Install

These are the installation instructions for Ubuntu 20.04:

```
sudo apt -y install curl gcc g++ make
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get update & sudo apt-get install -y nodejs
curl -sL https://dl.yarnpkg.com/debian/pubkey.gpg | gpg --dearmor | sudo tee /usr/share/keyrings/yarnkey.gpg >/dev/null
echo "deb [signed-by=/usr/share/keyrings/yarnkey.gpg] https://dl.yarnpkg.com/debian stable main" | sudo tee /etc/apt/sources.list.d/yarn.list
sudo apt-get update && sudo apt-get install -y yarn
yarn install
```

## Develop

To run in developer mode:

```
yarn start
```

## Build it!

You can compile it with:

```
yarn build
```

And deploy with:

```
yarn deploy
```

