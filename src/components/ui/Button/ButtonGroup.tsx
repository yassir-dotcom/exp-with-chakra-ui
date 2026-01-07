/** @jsxImportSource @emotion/react */
import { Children, cloneElement, isValidElement, forwardRef } from "react";
import { css } from "@emotion/react";
import type { ButtonProps, ButtonGroupPosition } from "./Button";

export interface ButtonGroupProps {
  /** The buttons to group together */
  children: React.ReactNode;
  /** Additional className */
  className?: string;
}

const buttonGroupStyles = css`
  display: inline-flex;
  align-items: center;
`;

export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({ children, className }, ref) => {
    const childArray = Children.toArray(children).filter(isValidElement);
    const childCount = childArray.length;

    return (
      <div ref={ref} css={buttonGroupStyles} className={className}>
        {childArray.map((child, index) => {
          if (!isValidElement<ButtonProps>(child)) return child;

          let groupPosition: ButtonGroupPosition = "none";

          if (childCount > 1) {
            if (index === 0) {
              groupPosition = "first";
            } else if (index === childCount - 1) {
              groupPosition = "last";
            } else {
              groupPosition = "middle";
            }
          }

          return cloneElement(child, {
            ...child.props,
            groupPosition,
          });
        })}
      </div>
    );
  }
);

ButtonGroup.displayName = "ButtonGroup";

export default ButtonGroup;




