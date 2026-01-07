/** @jsxImportSource @emotion/react */
import { forwardRef, useState } from "react";
import { chakra, Input as ChakraInput } from "@chakra-ui/react";
import { css } from "@emotion/react";
import { system } from "../../../theme";

export type InputFieldVariant = "default" | "filled" | "focus" | "disabled" | "error";
export type InputFieldSize = "sm" | "md" | "lg";

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Visual style variant */
  variant?: InputFieldVariant;
  /** Size of the input field */
  size?: InputFieldSize;
  /** Show hint text below input */
  showHint?: boolean;
  /** Hint text content */
  hintText?: string;
  /** Show help icon in input */
  showHelpIcon?: boolean;
  /** Show label above input */
  showLabel?: boolean;
  /** Label text */
  label?: string;
  /** Show required asterisk */
  isRequired?: boolean;
  /** Show left icon */
  showLeftIcon?: boolean;
  /** Left icon element */
  leftIcon?: React.ReactNode;
  /** Show right icon */
  showRightIcon?: boolean;
  /** Right icon element */
  rightIcon?: React.ReactNode;
  /** Full width mode */
  fullWidth?: boolean;
  /** Error message (sets variant to error) */
  errorMessage?: string;
}

// Get colors from theme tokens
const getTokenValue = (path: string): string => {
  const parts = path.split(".");
  let current: unknown = system._config.theme?.tokens?.colors;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return "";
    }
  }
  return (current as { value: string })?.value || "";
};

// Colors pulled from theme tokens (src/theme/index.ts)
const colors = {
  textSecondary: getTokenValue("input.text.secondary"),
  textPlaceholder: getTokenValue("input.text.placeholder"),
  textPrimary: getTokenValue("input.text.primary"),
  textQuaternary: getTokenValue("input.text.quaternary"),
  textError: getTokenValue("input.text.error"),
  borderPrimary: getTokenValue("input.border.primary"),
  borderBrand: getTokenValue("input.border.brand"),
  borderError: getTokenValue("input.border.error"),
  borderDisabled: getTokenValue("input.border.disabled"),
  bgPrimary: getTokenValue("input.bg.primary"),
  bgDisabled: getTokenValue("input.bg.disabled"),
  brandAccent: getTokenValue("input.brand.accent"),
  focusRing: getTokenValue("input.focus.ring"),
};

// Size configurations
const sizeConfig = {
  sm: {
    py: "6px",
    px: "10px",
    iconSize: "20px",
    fontSize: "16px",
    lineHeight: "24px",
  },
  md: {
    py: "8px",
    px: "12px",
    iconSize: "22px",
    fontSize: "16px",
    lineHeight: "24px",
  },
  lg: {
    py: "10px",
    px: "12px",
    iconSize: "24px",
    fontSize: "16px",
    lineHeight: "24px",
  },
};

const getInputContainerStyles = (
  variant: InputFieldVariant,
  size: InputFieldSize,
  isFocused: boolean
) => {
  const config = sizeConfig[size];
  
  const baseStyles = css`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: ${config.py} ${config.px};
    border-radius: 8px;
    width: 100%;
    overflow: hidden;
    transition: all 0.15s ease;
    box-shadow: 0px 1px 2px 0px rgba(10, 13, 18, 0.05);
  `;

  const getVariantStyles = () => {
    if (isFocused && variant !== "disabled" && variant !== "error") {
      return css`
        background-color: ${colors.bgPrimary};
        border: 1px solid ${colors.borderBrand};
        box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.1), 0px 0px 0px 3px ${colors.focusRing};
      `;
    }

    switch (variant) {
      case "default":
        return css`
          background-color: ${colors.bgPrimary};
          border: 1px solid ${colors.borderPrimary};
        `;
      case "filled":
        return css`
          background-color: ${colors.bgPrimary};
          border: 1px solid ${colors.borderPrimary};
        `;
      case "focus":
        return css`
          background-color: ${colors.bgPrimary};
          border: 1px solid ${colors.borderBrand};
          box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.1), 0px 0px 0px 3px ${colors.focusRing};
        `;
      case "disabled":
        return css`
          background-color: ${colors.bgDisabled};
          border: 1px solid ${colors.borderDisabled};
          cursor: not-allowed;
        `;
      case "error":
        return css`
          background-color: ${colors.bgPrimary};
          border: 1px solid ${colors.borderError};
          box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.1);
        `;
      default:
        return css``;
    }
  };

  return [baseStyles, getVariantStyles()];
};

const inputBaseStyles = css`
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  min-width: 0;
  padding: 0;
  margin: 0;
  height: auto;
  
  &::placeholder {
    color: ${colors.textPlaceholder};
  }

  &:disabled {
    cursor: not-allowed;
    color: ${colors.textPrimary};
    background: transparent;
  }
`;

const getInputTextColor = (variant: InputFieldVariant, hasValue: boolean) => {
  if (variant === "default" && !hasValue) {
    return css`color: ${colors.textPlaceholder};`;
  }
  return css`color: ${colors.textPrimary};`;
};

const labelWrapperStyles = css`
  display: flex;
  align-items: flex-start;
  gap: 2px;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
`;

const labelStyles = css`
  color: ${colors.textSecondary};
`;

const requiredStyles = css`
  color: ${colors.brandAccent};
`;

const hintStyles = css`
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: ${colors.textQuaternary};
  width: 100%;
`;

const hintErrorStyles = css`
  color: ${colors.textError};
`;

const iconStyles = (size: InputFieldSize) => css`
  flex-shrink: 0;
  width: ${sizeConfig[size].iconSize};
  height: ${sizeConfig[size].iconSize};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.textQuaternary};

  svg {
    width: 100%;
    height: 100%;
  }
`;

// Help icon SVG
const HelpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6.5 6.5C6.5 5.67157 7.17157 5 8 5C8.82843 5 9.5 5.67157 9.5 6.5C9.5 7.32843 8.82843 8 8 8V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="8" cy="11" r="0.75" fill="currentColor" />
  </svg>
);

// Default icon placeholder (circle)
const DefaultIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const Container = chakra("div");
const LabelWrapper = chakra("div");
const InputWrapper = chakra("div");
const HintText = chakra("p");

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      variant = "default",
      size = "lg",
      showHint = true,
      hintText = "Hint text",
      showHelpIcon = false,
      showLabel = true,
      label = "Email",
      isRequired = true,
      showLeftIcon = false,
      leftIcon,
      showRightIcon = false,
      rightIcon,
      fullWidth = false,
      errorMessage,
      disabled,
      value,
      defaultValue,
      placeholder = "olivia@untitledui.com",
      onChange,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [internalValue, setInternalValue] = useState(defaultValue?.toString() || "");
    
    const currentValue = value !== undefined ? value.toString() : internalValue;
    const hasValue = currentValue.length > 0;
    
    // Determine actual variant
    const actualVariant = errorMessage ? "error" : disabled ? "disabled" : variant;
    const displayHintText = errorMessage || hintText;
    const isError = actualVariant === "error";

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (value === undefined) {
        setInternalValue(e.target.value);
      }
      onChange?.(e);
    };

    return (
      <Container
        css={css`
          display: flex;
          flex-direction: column;
          gap: 6px;
          align-items: flex-start;
          width: ${fullWidth ? "100%" : "300px"};
        `}
      >
        {/* Input with Label */}
        <Container
          css={css`
            display: flex;
            flex-direction: column;
            gap: 6px;
            align-items: flex-start;
            width: 100%;
          `}
        >
          {/* Label */}
          {showLabel && (
            <LabelWrapper css={labelWrapperStyles}>
              <span css={labelStyles}>{label}</span>
              {isRequired && <span css={requiredStyles}>*</span>}
            </LabelWrapper>
          )}

          {/* Input Container */}
          <InputWrapper css={getInputContainerStyles(actualVariant, size, isFocused)}>
            {/* Left Icon */}
            {showLeftIcon && (
              <span css={iconStyles(size)}>
                {leftIcon || <DefaultIcon />}
              </span>
            )}

            {/* Input */}
            <ChakraInput
              ref={ref}
              value={currentValue}
              placeholder={placeholder}
              disabled={disabled || actualVariant === "disabled"}
              onChange={handleChange}
              onFocus={(e) => {
                setIsFocused(true);
                props.onFocus?.(e);
              }}
              onBlur={(e) => {
                setIsFocused(false);
                props.onBlur?.(e);
              }}
              css={[inputBaseStyles, getInputTextColor(actualVariant, hasValue)]}
              {...props}
            />

            {/* Help Icon */}
            {showHelpIcon && (
              <span css={css`
                flex-shrink: 0;
                width: 16px;
                height: 16px;
                color: ${colors.textQuaternary};
              `}>
                <HelpIcon />
              </span>
            )}

            {/* Right Icon */}
            {showRightIcon && (
              <span css={iconStyles(size)}>
                {rightIcon || <DefaultIcon />}
              </span>
            )}
          </InputWrapper>
        </Container>

        {/* Hint Text */}
        {showHint && (
          <HintText css={[hintStyles, isError && hintErrorStyles]}>
            {displayHintText}
          </HintText>
        )}
      </Container>
    );
  }
);

InputField.displayName = "InputField";

export default InputField;

