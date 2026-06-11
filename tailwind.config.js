/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          blue: "#06b6d4", // cyan-500
          darkblue: "#0891b2", // cyan-600
          lightcyan: "#ecfeff", // cyan-50
          border: "#e2e8f0", // slate-200
        }
      },
      backgroundImage: {
        'dot-matrix': "radial-gradient(#cbd5e1 1px, transparent 1px)",
      },
      backgroundSize: {
        'dot-matrix': "20px 20px",
      }
    },
  },
  plugins: [],
}
