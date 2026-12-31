/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand tokens — soft orchid palette anchored on #D69ADE
        brand: {
          plum:   "#311B40", // deep plum ink — headings, footer, strong contrast
          orchid: "#AA60C8", // rich orchid — primary buttons, key accents
          soft:   "#D69ADE", // signature orchid — highlights, gradients, rings
          lilac:  "#EABDE6", // blush lilac — borders, subtle badges
          petal:  "#FFDFEF", // petal mist — soft alternating backgrounds
          mist:   "#FCF9FC", // ivory orchid — clean page canvas
          bloom:  "#AA60C8", // alias kept for backwards compatibility
          ink:    "#311B40", // body heading ink
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
