import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'background-dark': '#1a202c',
        'background-light': '#f7fafc',
        'prowler-green': '#00df9a',
        'prowler-red': '#ff4d4d',
        'prowler-orange': '#ff9f40',
        'prowler-purple': '#8a3ffc',
        'prowler-blue': '#3b82f6',
      },
    },
  },
  plugins: [],
};
export default config;
