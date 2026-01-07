import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#f0f4ff" },
          100: { value: "#dbe4ff" },
          200: { value: "#bac8ff" },
          300: { value: "#91a7ff" },
          400: { value: "#748ffc" },
          500: { value: "#5c7cfa" },
          600: { value: "#4c6ef5" },
          700: { value: "#4263eb" },
          800: { value: "#3b5bdb" },
          900: { value: "#364fc7" },
        },
        neutral: {
          50: { value: "#f8f9fa" },
          100: { value: "#f1f3f5" },
          200: { value: "#e9ecef" },
          300: { value: "#dee2e6" },
          400: { value: "#ced4da" },
          500: { value: "#adb5bd" },
          600: { value: "#868e96" },
          700: { value: "#495057" },
          800: { value: "#343a40" },
          900: { value: "#212529" },
        },
        success: {
          50: { value: "#ebfbee" },
          100: { value: "#d3f9d8" },
          200: { value: "#b2f2bb" },
          300: { value: "#8ce99a" },
          400: { value: "#69db7c" },
          500: { value: "#51cf66" },
          600: { value: "#40c057" },
          700: { value: "#37b24d" },
          800: { value: "#2f9e44" },
          900: { value: "#2b8a3e" },
        },
        danger: {
          50: { value: "#fff5f5" },
          100: { value: "#ffe3e3" },
          200: { value: "#ffc9c9" },
          300: { value: "#ffa8a8" },
          400: { value: "#ff8787" },
          500: { value: "#ff6b6b" },
          600: { value: "#fa5252" },
          700: { value: "#f03e3e" },
          800: { value: "#e03131" },
          900: { value: "#c92a2a" },
        },
        warning: {
          50: { value: "#fff9db" },
          100: { value: "#fff3bf" },
          200: { value: "#ffec99" },
          300: { value: "#ffe066" },
          400: { value: "#ffd43b" },
          500: { value: "#fcc419" },
          600: { value: "#fab005" },
          700: { value: "#f59f00" },
          800: { value: "#f08c00" },
          900: { value: "#e67700" },
        },
        // InputField colors from Figma (exact values - do not change)
        input: {
          text: {
            primary: { value: "#111322" },
            secondary: { value: "#404968" },
            placeholder: { value: "#7d89b0" },
            quaternary: { value: "#5d6b98" },
            error: { value: "#d92d20" },
          },
          border: {
            primary: { value: "#b9c0d4" },
            brand: { value: "#3658d8" },
            error: { value: "#f04438" },
            disabled: { value: "#b9c0d4" },
          },
          bg: {
            primary: { value: "#ffffff" },
            disabled: { value: "#eff1f5" },
          },
          brand: {
            accent: { value: "#2546c1" },
          },
          focus: {
            ring: { value: "rgba(69, 89, 224, 0.1)" },
          },
        },
      },
      fonts: {
        heading: { value: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" },
        body: { value: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" },
      },
      radii: {
        sm: { value: "4px" },
        md: { value: "8px" },
        lg: { value: "12px" },
        xl: { value: "16px" },
        full: { value: "9999px" },
      },
    },
    semanticTokens: {
      colors: {
        "button.brand.solid": { value: "{colors.brand.600}" },
        "button.brand.solidHover": { value: "{colors.brand.700}" },
        "button.brand.outline": { value: "{colors.brand.600}" },
        "button.brand.ghost": { value: "{colors.brand.600}" },
        "button.danger.solid": { value: "{colors.danger.600}" },
        "button.danger.solidHover": { value: "{colors.danger.700}" },
        "button.success.solid": { value: "{colors.success.600}" },
        "button.success.solidHover": { value: "{colors.success.700}" },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);





