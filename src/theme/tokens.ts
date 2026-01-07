/**
 * Design Tokens exported from Figma
 * Auto-generated from Figma variables
 */

export const tokens = {
  colors: {
    text: {
      placeholder: "#7d89b0",
    },
  },

  typography: {
    fontFamily: {
      body: "Inter",
    },

    fontSize: {
      sm: "14px",
    },

    fontWeight: {
      medium: 500,
    },

    lineHeight: {
      sm: "20px",
    },
  },

  // Composite text styles
  textStyles: {
    sm: {
      medium: {
        fontFamily: "Inter",
        fontWeight: 500,
        fontSize: "14px",
        lineHeight: "20px",
        letterSpacing: "0",
      },
    },
  },
} as const;

// Type exports for TypeScript usage
export type Tokens = typeof tokens;
export type ColorTokens = typeof tokens.colors;
export type TypographyTokens = typeof tokens.typography;
export type TextStyleTokens = typeof tokens.textStyles;





