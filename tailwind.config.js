/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
  ],
  prefix: "",
  theme: {
    screens: {
      sm: "780px",
      md: "1480px",
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        primary: "#131D32",
        hoverPrimary: "#2D3B59",
        indigo: "#EEF3FF",
        hoverIndigo: "#D6DDF2",
        deepBlue: "#1E2E40",
        orange: "#FF8F4F",
        error: "#ef5350",
        warning: "#ff9800",
        secondary: "#355982",
        lightBlue: "#171717",
        lightGreen: "#53BC71",
        customDark: "rgba(16, 16, 26, 0.00)",
        customMid: "rgba(16, 16, 26, 0.50)",
        customEnd: "#10101A",
        customHover: 'rgba(255, 255, 255, 0.10)',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      fontFamily: {
        roboto: "Roboto",
        jkt: "PlusJakartaSans",
      },
      fontSize: {
        responsive: "clamp(1rem, 2.5vw, 2rem)",
      },
      content: {
        bullet: '"• "',
      },
      letterSpacing: {
        custom: "0.32px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
