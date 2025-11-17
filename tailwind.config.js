/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      maxWidth: {
        sm: "990px",
        DEFAULT: "1100px",
      },
      fontSize: {
        xxs: "0.7rem",
        xs: "0.8rem",
        sm: "1rem",
        base: "0.7rem",
        xl: "1.6rem",
        xxl: "3rem",
      },
      fontWeight: {
        thin: "200",
        light: "300",
        normal: "400",
        bold: "400",
      },
      lineHeight: {
        tight: "1",
        snug: "1.7",
        relaxed: "1.8",
      },
      colors: {
        primary: "#0033ff",
        dark: "#303030",
        light: "#fff",
      },
      padding: {
        15: "15px",
      },
      width: {
        30: "120px",
        70: "280px",
      },
    },
  },

  plugins: [
    function ({ addComponents, theme }) {
      addComponents({
        ".container-sm": {
          maxWidth: theme("maxWidth.sm"),
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: theme("padding.15"),
          paddingRight: theme("padding.15"),
        },
        ".container": {
          maxWidth: theme("maxWidth.DEFAULT"),
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: theme("padding.15"),
          paddingRight: theme("padding.15"),
        },
      });
    },
  ],
};
