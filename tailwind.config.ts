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
        background: "var(--background)",
        foreground: "var(--foreground)",
        // 国风主色调：青黛、朱砂、米白
        ink: {
          50: "#f0f4f4",
          100: "#d9e3e3",
          200: "#b3c7c7",
          300: "#86a8a8",
          400: "#5e8a8a",
          500: "#3d6b6b", // 青黛主色
          600: "#2d5252",
          700: "#1e3a3a",
          800: "#102525",
          900: "#081515",
        },
        cinnabar: {
          50: "#fef3f0",
          100: "#fce0d8",
          200: "#f9c0b0",
          300: "#f5a088",
          400: "#f08060",
          500: "#c45a3a", // 朱砂主色
          600: "#a04830",
          700: "#7c3826",
          800: "#58281c",
          900: "#341812",
        },
        rice: {
          50: "#fefcf8",
          100: "#fdf9f0",
          200: "#faf0d8",
          300: "#f5e4bc",
          400: "#efd8a0",
          500: "#d4c4a0",
          600: "#b8a880",
          700: "#9c8c64",
          800: "#807048",
          900: "#645430",
        },
        parchment: {
          50: "#fdfbf7",
          100: "#faf5ea",
          200: "#f5ebd5",
          300: "#ede0bd",
          400: "#e0d0a0",
          500: "#d0c090",
          600: "#b0a070",
          700: "#908058",
          800: "#706040",
          900: "#504030",
        },
        jade: {
          50: "#f0faf4",
          100: "#d8f0e0",
          200: "#b0e0c4",
          300: "#80d0a0",
          400: "#50c080",
          500: "#30a060",
          600: "#208050",
          700: "#186040",
          800: "#104030",
          900: "#082020",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
        sans: ['"Noto Sans SC"', '"Source Han Sans SC"', 'sans-serif'],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "fade-in-down": "fadeInDown 0.6s ease-out",
        "slide-in-left": "slideInLeft 0.5s ease-out",
        "slide-in-right": "slideInRight 0.5s ease-out",
        "float": "float 3s ease-in-out infinite",
        "ink-spread": "inkSpread 1.5s ease-out",
        "brush-stroke": "brushStroke 1s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        inkSpread: {
          "0%": { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
        brushStroke: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      backgroundImage: {
        "chinese-pattern": "url('/images/chinese-pattern.png')",
        "ink-wash": "url('/images/ink-wash.png')",
      },
    },
  },
  plugins: [],
};
export default config;