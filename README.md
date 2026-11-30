# Iago Suárez personal website

This is just the code of my personal website

## Homepage design

The homepage implements the blue design saved in `new_look/BlueWebSanSerif.htm`
using the existing React app, with Manrope sans-serif headings and body text.
Its sections live in `src/components/home/`, with publication and project content in
`src/data/home.js`. The reference styling is scoped to `.home-page` in
`src/styles/home-reference.css`; interaction and accessibility styles are in
`src/styles/home.css`. Fonts and icons are served locally from `src/fonts/`.
Images, PDFs, videos, the `/elsed` route, and its WebAssembly demo use the existing
project assets and GitHub Pages setup.

Run `npm install`, then `npm start` to develop, or `npm run build` to create the
production output in `build/`. Run `npm test -- --watchAll=false` for navigation
and routing tests. When `new_look/` is present, the tests also compare each section's
text, element structure, and image bytes against the supplied design, allowing for
the requested removal of section labels. Compact spacing is set in `src/styles/home.css`.
Those reference comparisons are skipped when the optional browser export is absent.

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

