/** @jsxImportSource @emotion/react */
import { forwardRef } from "react";
import { chakra, Box } from "@chakra-ui/react";
import { css } from "@emotion/react";
import { Button, ButtonGroup } from "../Button";

export interface ChatbotTool {
  id: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "gray";
}

export interface Chatbot {
  id: string;
  name: string;
  description?: string;
  avatar?: string;
  isActive: boolean;
  pagesCrawled: number;
  filesIndexed: number;
  channels: number;
  tools?: ChatbotTool[];
}

export interface ChatbotTableProps {
  /** Array of chatbot data to display */
  data: Chatbot[];
  /** Whether the table is in a loading state */
  isLoading?: boolean;
  /** Callback when a bot name is clicked */
  onBotClick?: (chatbot: Chatbot) => void;
  /** Callback when status toggle is changed */
  onStatusChange?: (chatbot: Chatbot, isActive: boolean) => void;
  /** Callback when Edit button is clicked */
  onEdit?: (chatbot: Chatbot) => void;
  /** Callback when more actions is clicked */
  onMoreActions?: (chatbot: Chatbot) => void;
  /** Whether to show the header */
  showHeader?: boolean;
  /** Empty state message */
  emptyMessage?: string;
}

// Design tokens from Figma
const colors = {
  // Background colors
  bgPrimary: "#FFFFFF",
  bgSecondary: "#F9F9FB",
  // Border colors
  borderTertiary: "#EFF1F5",
  // Text colors
  textSecondary: "#404968",
  textPlaceholder: "#7D89B0",
  // Brand colors
  brand500: "#3658D8",
  // Status/utility colors
  success500: "#17B26A",
  // Tool badge colors
  utilityBlue100: "#D1E9FF",
  utilityGreen100: "#D3F8DF",
  utilityGrayBlue100: "#EFF1F5",
  utilityGrayBlue600: "#4A5578",
  // Shadow colors
  shadowXs: "rgba(10, 13, 18, 0.05)",
  shadowSkeuomorphicInner: "rgba(10, 13, 18, 0.05)",
  shadowSkeuomorphicInnerBorder: "rgba(10, 13, 18, 0.18)",
};

// Table container styles
const tableContainerStyles = css`
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderTertiary};
  border-radius: 8px;
  overflow: hidden;
  width: 100%;
  padding: 0 5px;
`;

const tableStyles = css`
  width: 100%;
  border-collapse: collapse;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
`;

// Header row styles
const headerRowStyles = css`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
`;

const headerCellStyles = css`
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: ${colors.textSecondary};
  white-space: nowrap;
`;

// Body row styles
const bodyRowStyles = css`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  background-color: ${colors.bgPrimary};

  &:first-of-type {
    border-radius: 8px 8px 0 0;
  }

  &:last-of-type {
    border-radius: 0 0 8px 8px;
  }

  &:only-child {
    border-radius: 8px;
  }
`;

const dataCellStyles = css`
  padding: 12px;
  display: flex;
  align-items: center;
  align-self: stretch;
  max-width: 400px;
`;

// Toggle switch styles
const toggleContainerStyles = css`
  width: 34px;
  height: 20px;
  border-radius: 9999px;
  position: relative;
  cursor: pointer;
  transition: background-color 0.2s ease;
`;

const toggleActiveStyles = css`
  background-color: ${colors.success500};
`;

const toggleInactiveStyles = css`
  background-color: #E9EAEB;
`;

const toggleKnobStyles = css`
  width: 16px;
  height: 16px;
  background-color: white;
  border-radius: 9999px;
  position: absolute;
  top: 2px;
  transition: left 0.2s ease;
`;

const toggleKnobActiveStyles = css`
  left: 16px;
`;

const toggleKnobInactiveStyles = css`
  left: 2px;
`;

// Bot info styles
const botInfoContainerStyles = css`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const botAvatarStyles = css`
  width: 45px;
  height: 45px;
  border-radius: 8px;
  background-color: ${colors.bgSecondary};
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const botNameStyles = css`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${colors.brand500};
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const botDescriptionStyles = css`
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: ${colors.textPlaceholder};
`;

// Data cell text styles
const dataTextStyles = css`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${colors.textPlaceholder};
`;

// Tool badge styles
const toolsContainerStyles = css`
  display: flex;
  align-items: center;
  padding-right: 9px;
`;

const toolBadgeStyles = css`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid white;
  margin-right: -9px;
  position: relative;

  svg, img {
    width: 20px;
    height: 20px;
  }
`;

const toolBadgeBlueStyles = css`
  background-color: ${colors.utilityBlue100};
`;

const toolBadgeGreenStyles = css`
  background-color: ${colors.utilityGreen100};
`;

const toolBadgeGrayStyles = css`
  background-color: ${colors.utilityGrayBlue100};
`;

const toolCountBadgeStyles = css`
  background-color: ${colors.utilityGrayBlue100};
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: ${colors.utilityGrayBlue600};
`;


// Loading skeleton styles
const skeletonStyles = css`
  background: linear-gradient(
    90deg,
    #F5F5F5 25%,
    #E9EAEB 50%,
    #F5F5F5 75%
  );
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;

  @keyframes shimmer {
    0% {
      background-position: -200px 0;
    }
    100% {
      background-position: 200px 0;
    }
  }
`;

const emptyStateStyles = css`
  padding: 48px 24px;
  text-align: center;
  color: ${colors.textPlaceholder};
  font-size: 14px;
  line-height: 20px;
  background-color: ${colors.bgPrimary};
  border-radius: 8px;
`;

// Styled components
const StyledTable = chakra("div");
const StyledRow = chakra("div");
const StyledCell = chakra("div");

// Dots vertical icon
const DotsVerticalIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10 10.8333C10.4602 10.8333 10.8333 10.4602 10.8333 10C10.8333 9.53976 10.4602 9.16667 10 9.16667C9.53976 9.16667 9.16667 9.53976 9.16667 10C9.16667 10.4602 9.53976 10.8333 10 10.8333Z"
      stroke="currentColor"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 5C10.4602 5 10.8333 4.6269 10.8333 4.16667C10.8333 3.70643 10.4602 3.33333 10 3.33333C9.53976 3.33333 9.16667 3.70643 9.16667 4.16667C9.16667 4.6269 9.53976 5 10 5Z"
      stroke="currentColor"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 16.6667C10.4602 16.6667 10.8333 16.2936 10.8333 15.8333C10.8333 15.3731 10.4602 15 10 15C9.53976 15 9.16667 15.3731 9.16667 15.8333C9.16667 16.2936 9.53976 16.6667 10 16.6667Z"
      stroke="currentColor"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Default bot avatar placeholder
const DefaultBotAvatar = () => (
  <div css={css`
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #EFF1F5 0%, #D5D7DA 100%);
    display: flex;
    align-items: center;
    justify-content: center;
  `}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 5C13.66 5 15 6.34 15 8C15 9.66 13.66 11 12 11C10.34 11 9 9.66 9 8C9 6.34 10.34 5 12 5ZM12 19.2C9.5 19.2 7.29 17.92 6 15.98C6.03 13.99 10 12.9 12 12.9C14 12.9 17.97 13.99 18 15.98C16.71 17.92 14.5 19.2 12 19.2Z"
        fill="#7D89B0"
      />
    </svg>
  </div>
);

// Toggle switch component
const ToggleSwitch = ({
  isActive,
  onChange,
}: {
  isActive: boolean;
  onChange?: () => void;
}) => (
  <div
    css={[toggleContainerStyles, isActive ? toggleActiveStyles : toggleInactiveStyles]}
    onClick={onChange}
    role="switch"
    aria-checked={isActive}
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onChange?.();
      }
    }}
  >
    <div css={[toggleKnobStyles, isActive ? toggleKnobActiveStyles : toggleKnobInactiveStyles]} />
  </div>
);

// Tool badge component
const ToolBadge = ({
  tool,
  isCount,
  count,
}: {
  tool?: ChatbotTool;
  isCount?: boolean;
  count?: number;
}) => {
  if (isCount && count !== undefined) {
    return (
      <div css={[toolBadgeStyles, toolCountBadgeStyles]}>
        +{count}
      </div>
    );
  }

  if (!tool) return null;

  const colorStyles = {
    blue: toolBadgeBlueStyles,
    green: toolBadgeGreenStyles,
    gray: toolBadgeGrayStyles,
  };

  return (
    <div css={[toolBadgeStyles, colorStyles[tool.color]]}>
      {tool.icon}
    </div>
  );
};

// Loading skeleton row
const SkeletonRow = () => (
  <StyledRow css={bodyRowStyles}>
    <StyledCell css={[dataCellStyles, css`width: 68px; flex-shrink: 0;`]}>
      <div css={[skeletonStyles, css`width: 34px; height: 20px; border-radius: 9999px;`]} />
    </StyledCell>
    <StyledCell css={[dataCellStyles, css`flex: 1; min-width: 330px;`]}>
      <div css={botInfoContainerStyles}>
        <div css={[skeletonStyles, css`width: 45px; height: 45px; border-radius: 8px;`]} />
        <div>
          <div css={[skeletonStyles, css`width: 120px; height: 24px; margin-bottom: 4px;`]} />
          <div css={[skeletonStyles, css`width: 100px; height: 20px;`]} />
        </div>
      </div>
    </StyledCell>
    <StyledCell css={[dataCellStyles, css`flex: 1;`]}>
      <div css={[skeletonStyles, css`width: 40px; height: 24px;`]} />
    </StyledCell>
    <StyledCell css={[dataCellStyles, css`flex: 1;`]}>
      <div css={[skeletonStyles, css`width: 40px; height: 24px;`]} />
    </StyledCell>
    <StyledCell css={[dataCellStyles, css`flex: 1;`]}>
      <div css={[skeletonStyles, css`width: 40px; height: 24px;`]} />
    </StyledCell>
    <StyledCell css={[dataCellStyles, css`flex: 1;`]}>
      <div css={toolsContainerStyles}>
        {[1, 2, 3].map((i) => (
          <div key={i} css={[skeletonStyles, css`width: 32px; height: 32px; border-radius: 8px; margin-right: -9px;`]} />
        ))}
      </div>
    </StyledCell>
    <StyledCell css={[dataCellStyles, css`width: 112px; flex-shrink: 0;`]}>
      <div css={[skeletonStyles, css`width: 80px; height: 36px; border-radius: 8px;`]} />
    </StyledCell>
  </StyledRow>
);

export const ChatbotTable = forwardRef<HTMLDivElement, ChatbotTableProps>(
  (
    {
      data,
      isLoading = false,
      onBotClick,
      onStatusChange,
      onEdit,
      onMoreActions,
      showHeader = true,
      emptyMessage = "No chatbots found",
    },
    ref
  ) => {
    return (
      <Box css={tableContainerStyles} ref={ref}>
        <StyledTable css={tableStyles}>
          {showHeader && (
            <StyledRow css={headerRowStyles}>
              <StyledCell css={[headerCellStyles, css`width: 68px; flex-shrink: 0;`]}>
                Status
              </StyledCell>
              <StyledCell css={[headerCellStyles, css`flex: 1; min-width: 330px;`]}>
                Bot name
              </StyledCell>
              <StyledCell css={[headerCellStyles, css`flex: 1;`]}>
                Pages crawled
              </StyledCell>
              <StyledCell css={[headerCellStyles, css`flex: 1;`]}>
                Files indexed
              </StyledCell>
              <StyledCell css={[headerCellStyles, css`flex: 1;`]}>
                Channels
              </StyledCell>
              <StyledCell css={[headerCellStyles, css`flex: 1;`]}>
                Tools
              </StyledCell>
              <StyledCell css={[headerCellStyles, css`width: 112px; flex-shrink: 0;`]}>
                Actions
              </StyledCell>
            </StyledRow>
          )}

          {isLoading ? (
            <>
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
            </>
          ) : data.length === 0 ? (
            <div css={emptyStateStyles}>{emptyMessage}</div>
          ) : (
            data.map((chatbot) => (
              <StyledRow key={chatbot.id} css={bodyRowStyles}>
                {/* Status toggle */}
                <StyledCell css={[dataCellStyles, css`width: 68px; flex-shrink: 0;`]}>
                  <ToggleSwitch
                    isActive={chatbot.isActive}
                    onChange={() => onStatusChange?.(chatbot, !chatbot.isActive)}
                  />
                </StyledCell>

                {/* Bot name with avatar */}
                <StyledCell css={[dataCellStyles, css`flex: 1; min-width: 330px;`]}>
                  <div css={botInfoContainerStyles}>
                    <div css={botAvatarStyles}>
                      {chatbot.avatar ? (
                        <img src={chatbot.avatar} alt={chatbot.name} />
                      ) : (
                        <DefaultBotAvatar />
                      )}
                    </div>
                    <div>
                      <div
                        css={botNameStyles}
                        onClick={() => onBotClick?.(chatbot)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onBotClick?.(chatbot);
                          }
                        }}
                      >
                        {chatbot.name}
                      </div>
                      {chatbot.description && (
                        <div css={botDescriptionStyles}>{chatbot.description}</div>
                      )}
                    </div>
                  </div>
                </StyledCell>

                {/* Pages crawled */}
                <StyledCell css={[dataCellStyles, css`flex: 1;`]}>
                  <span css={dataTextStyles}>{chatbot.pagesCrawled}</span>
                </StyledCell>

                {/* Files indexed */}
                <StyledCell css={[dataCellStyles, css`flex: 1;`]}>
                  <span css={dataTextStyles}>{chatbot.filesIndexed}</span>
                </StyledCell>

                {/* Channels */}
                <StyledCell css={[dataCellStyles, css`flex: 1;`]}>
                  <span css={dataTextStyles}>{chatbot.channels}</span>
                </StyledCell>

                {/* Tools */}
                <StyledCell css={[dataCellStyles, css`flex: 1;`]}>
                  {chatbot.tools && chatbot.tools.length > 0 && (
                    <div css={toolsContainerStyles}>
                      {chatbot.tools.slice(0, 3).map((tool) => (
                        <ToolBadge key={tool.id} tool={tool} />
                      ))}
                      {chatbot.tools.length > 3 && (
                        <ToolBadge isCount count={chatbot.tools.length - 3} />
                      )}
                    </div>
                  )}
                </StyledCell>

                {/* Actions */}
                <StyledCell css={[dataCellStyles, css`width: 112px; flex-shrink: 0; background: white;`]}>
                  <ButtonGroup>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onEdit?.(chatbot)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      iconOnly
                      leftIcon={<DotsVerticalIcon />}
                      onClick={() => onMoreActions?.(chatbot)}
                      aria-label="More actions"
                    />
                  </ButtonGroup>
                </StyledCell>
              </StyledRow>
            ))
          )}
        </StyledTable>
      </Box>
    );
  }
);

ChatbotTable.displayName = "ChatbotTable";

export default ChatbotTable;
