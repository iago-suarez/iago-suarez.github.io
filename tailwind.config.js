const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

module.exports = {
  content: [
    "./src/components/home/**/*.js",
    "./src/data/**/*.js",
    "./src/pages/Home.js",
  ],
  // Bootstrap still serves the project pages; keep homepage utilities scoped.
  important: ".home-page",
  corePlugins: { preflight: false },
  theme: {
    extend: {
      opacity: { 15: "0.15" },
      colors: Object.fromEntries(
        ["background", "primary", "accent", "secondary", "foreground"].map(
          (name) => [
            name,
            Object.fromEntries(
              shades.map((shade) => [
                shade,
                ({ opacityValue = 1 }) =>
                  `oklch(var(--${name}-${shade}) / ${opacityValue})`,
              ]),
            ),
          ],
        ),
      ),
      fontFamily: {
        heading: "var(--font-heading)",
        label: "var(--font-label)",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: { rise: "rise .9s cubic-bezier(.2,.7,.2,1) both" },
    },
  },
};
