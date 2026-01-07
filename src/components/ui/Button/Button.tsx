/** @jsxImportSource @emotion/react */
import { forwardRef } from "react";
import { chakra } from "@chakra-ui/react";
import { css } from "@emotion/react";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "linkGray" | "linkColor";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonGroupPosition = "first" | "middle" | "last" | "none";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the button */
  variant?: ButtonVariant;
  /** Size of the button */
  size?: ButtonSize;
  /** Whether the button is in a loading state */
  isLoading?: boolean;
  /** Text to display when loading */
  loadingText?: string;
  /** Icon to display on the left side */
  leftIcon?: React.ReactElement;
  /** Icon to display on the right side */
  rightIcon?: React.ReactElement;
  /** Whether the button should take full width */
  fullWidth?: boolean;
  /** Icon-only button mode */
  iconOnly?: boolean;
  /** Position in a button group */
  groupPosition?: ButtonGroupPosition;
}

// Size styles based on Figma specs
const sizeStyles = {
  sm: css`
    height: 36px;
    min-width: 36px;
    font-size: 14px;
    line-height: 20px;
    padding: 8px 12px;
    gap: 4px;
  `,
  md: css`
    height: 40px;
    min-width: 40px;
    font-size: 14px;
    line-height: 20px;
    padding: 10px 14px;
    gap: 4px;
  `,
  lg: css`
    height: 44px;
    min-width: 44px;
    font-size: 16px;
    line-height: 24px;
    padding: 10px 16px;
    gap: 6px;
  `,
};

// Icon-only size styles
const iconOnlySizeStyles = {
  sm: css`
    height: 36px;
    width: 36px;
    padding: 8px;
  `,
  md: css`
    height: 40px;
    width: 40px;
    padding: 10px;
  `,
  lg: css`
    height: 44px;
    width: 44px;
    padding: 12px;
  `,
};

// Skeuomorphic shadow effect from Figma
const skeuomorphicShadow = `
  0px 1px 2px 0px rgba(10, 13, 18, 0.05),
  inset 0px 0px 0px 1px rgba(10, 13, 18, 0.18),
  inset 0px -2px 0px 0px rgba(10, 13, 18, 0.05)
`;

const getVariantStyles = (variant: ButtonVariant) => {
  switch (variant) {
    case "primary":
      return css`
        background-color: #3658d8;
        color: white;
        border: none;
        box-shadow: ${skeuomorphicShadow};
        text-shadow: 0px 1px 2px #2237c9;

        &:hover:not(:disabled) {
          background-color: #2b46ad;
        }

        &:focus-visible:not(:disabled),
        &:active:not(:disabled) {
          background-color: #3658d8;
          outline: none;
          box-shadow: ${skeuomorphicShadow}, 0 0 0 3px #d7def7;
        }

        &:disabled {
          background-color: #eff1f5;
          color: #7d89b0;
          text-shadow: none;
          box-shadow: ${skeuomorphicShadow};
        }
      `;

    case "secondary":
      return css`
        background-color: white;
        color: #404968;
        border: none;
        box-shadow: ${skeuomorphicShadow};

        &:hover:not(:disabled) {
          background-color: #f9f9fb;
          color: #30374f;
        }

        &:focus-visible:not(:disabled),
        &:active:not(:disabled) {
          background-color: white;
          outline: none;
          box-shadow: ${skeuomorphicShadow}, 0 0 0 3px #dcdfea;
        }

        &:disabled {
          background-color: #f9f9fb;
          color: #b9c0d4;
          border: 1px solid #dcdfea;
          box-shadow: 0px 1px 2px 0px rgba(10, 13, 18, 0.05);
        }
      `;

    case "tertiary":
      return css`
        background-color: transparent;
        color: #4a5578;
        border: none;
        box-shadow: none;

        &:hover:not(:disabled) {
          background-color: #f9f9fb;
          color: #404968;
        }

        &:focus-visible:not(:disabled),
        &:active:not(:disabled) {
          background-color: transparent;
          outline: none;
          box-shadow: 0 0 0 3px #d7def7;
        }

        &:disabled {
          background-color: transparent;
          color: #b9c0d4;
        }
      `;

    case "linkGray":
      return css`
        background-color: transparent;
        color: #4a5578;
        border: none;
        box-shadow: none;
        padding: 0 !important;
        height: auto !important;
        min-width: auto !important;

        &:hover:not(:disabled) {
          color: #4a5578;
        }

        &:focus-visible:not(:disabled),
        &:active:not(:disabled) {
          outline: none;
          box-shadow: 0 0 0 3px #d7def7;
          border-radius: 4px;
        }

        &:disabled {
          color: #b9c0d4;
        }
      `;

    case "linkColor":
      return css`
        background-color: transparent;
        color: #203582;
        border: none;
        box-shadow: none;
        padding: 0 !important;
        height: auto !important;
        min-width: auto !important;

        &:hover:not(:disabled) {
          color: #162356;
        }

        &:focus-visible:not(:disabled),
        &:active:not(:disabled) {
          outline: none;
          box-shadow: 0 0 0 3px #d7def7;
          border-radius: 4px;
        }

        &:disabled {
          color: #ccc;
        }
      `;

    default:
      return css``;
  }
};

const baseStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  position: relative;
  white-space: nowrap;
  user-select: none;
  border-radius: 8px;
  overflow: hidden;

  &:disabled {
    cursor: not-allowed;
  }
`;

// Group position styles for button groups
const getGroupPositionStyles = (position: ButtonGroupPosition) => {
  switch (position) {
    case "first":
      return css`
        border-radius: 8px 0 0 8px;
      `;
    case "middle":
      return css`
        border-radius: 0;
        border-left: 1px solid #c9caca;
        margin-left: -1px;
      `;
    case "last":
      return css`
        border-radius: 0 8px 8px 0;
        border-left: 1px solid #c9caca;
        margin-left: -1px;
      `;
    default:
      return css``;
  }
};

const loadingStyles = css`
  position: relative;
  color: transparent !important;
  text-shadow: none !important;

  &::after {
    content: "";
    position: absolute;
    width: 16px;
    height: 16px;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: button-spin 0.6s linear infinite;
  }

  @keyframes button-spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const StyledButton = chakra("button");

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      loadingText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      iconOnly = false,
      groupPosition = "none",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;
    const isLinkVariant = variant === "linkGray" || variant === "linkColor";

    return (
      <StyledButton
        ref={ref}
        disabled={isDisabled}
        css={[
          baseStyles,
          !isLinkVariant && (iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size]),
          isLinkVariant && sizeStyles[size],
          getVariantStyles(variant),
          groupPosition !== "none" && getGroupPositionStyles(groupPosition),
          isLoading && !loadingText && loadingStyles,
          fullWidth &&
            css`
              width: 100%;
            `,
        ]}
        {...props}
      >
        {isLoading && loadingText ? (
          <>
            <LoadingSpinner variant={variant} />
            {loadingText}
          </>
        ) : (
          <>
            {leftIcon && <span className="button-icon left">{leftIcon}</span>}
            {!iconOnly && children}
            {rightIcon && <span className="button-icon right">{rightIcon}</span>}
          </>
        )}
      </StyledButton>
    );
  }
);

Button.displayName = "Button";

const LoadingSpinner = ({ variant }: { variant: ButtonVariant }) => {
  const color = variant === "primary" ? "white" : "#4a5578";
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      style={{
        animation: "button-spin 0.6s linear infinite",
      }}
    >
      <style>{`@keyframes button-spin { to { transform: rotate(360deg); } }`}</style>
      <circle
        cx="10"
        cy="10"
        r="7"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="32"
        strokeDashoffset="8"
        fill="none"
      />
    </svg>
  );
};

export default Button;
