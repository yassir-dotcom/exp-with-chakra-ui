import type { Meta, StoryObj } from "@storybook/react-vite";
import { Flex, Box, Text } from "@chakra-ui/react";
import { useState } from "react";
import { ChatbotTable, type Chatbot, type ChatbotTool } from "./ChatbotTable";

const meta: Meta<typeof ChatbotTable> = {
  title: "Design System/ChatbotTable",
  component: ChatbotTable,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A table component designed specifically for displaying chatbot data. Features status toggle, bot avatars, tool badges, and action buttons. Follows the Figma design system.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isLoading: {
      control: "boolean",
      description: "Whether the table is in a loading state",
    },
    showHeader: {
      control: "boolean",
      description: "Whether to show the table header",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    emptyMessage: {
      control: "text",
      description: "Message to display when there are no chatbots",
      table: {
        defaultValue: { summary: "No chatbots found" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Tool icons
const WebIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10 18.3333C14.6024 18.3333 18.3334 14.6024 18.3334 10C18.3334 5.39763 14.6024 1.66667 10 1.66667C5.39765 1.66667 1.66669 5.39763 1.66669 10C1.66669 14.6024 5.39765 18.3333 10 18.3333Z"
      stroke="#2E90FA"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1.66669 10H18.3334"
      stroke="#2E90FA"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 1.66667C12.0844 3.94863 13.269 6.91003 13.3334 10C13.269 13.09 12.0844 16.0514 10 18.3333C7.91562 16.0514 6.73106 13.09 6.66669 10C6.73106 6.91003 7.91562 3.94863 10 1.66667Z"
      stroke="#2E90FA"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M17.0833 9.58333C17.0833 13.4953 13.9953 16.5833 10.0833 16.5833C8.91667 16.5833 7.81667 16.3 6.85 15.8L2.91667 17.0833L4.2 13.15C3.7 12.1833 3.41667 11.0833 3.41667 9.91667C3.41667 6.00467 6.50467 2.91667 10.4167 2.91667C14.3287 2.91667 17.4167 6.00467 17.4167 9.91667"
      stroke="#17B26A"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SlackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.58333 12.5C4.58333 13.4205 3.83714 14.1667 2.91667 14.1667C1.99619 14.1667 1.25 13.4205 1.25 12.5C1.25 11.5795 1.99619 10.8333 2.91667 10.8333H4.58333V12.5Z" fill="#E01E5A"/>
    <path d="M5.41667 12.5C5.41667 11.5795 6.16286 10.8333 7.08333 10.8333C8.00381 10.8333 8.75 11.5795 8.75 12.5V17.0833C8.75 18.0038 8.00381 18.75 7.08333 18.75C6.16286 18.75 5.41667 18.0038 5.41667 17.0833V12.5Z" fill="#E01E5A"/>
    <path d="M7.08333 4.58333C6.16286 4.58333 5.41667 3.83714 5.41667 2.91667C5.41667 1.99619 6.16286 1.25 7.08333 1.25C8.00381 1.25 8.75 1.99619 8.75 2.91667V4.58333H7.08333Z" fill="#36C5F0"/>
    <path d="M7.08333 5.41667C8.00381 5.41667 8.75 6.16286 8.75 7.08333C8.75 8.00381 8.00381 8.75 7.08333 8.75H2.5C1.57952 8.75 0.833333 8.00381 0.833333 7.08333C0.833333 6.16286 1.57952 5.41667 2.5 5.41667H7.08333Z" fill="#36C5F0"/>
    <path d="M15 7.08333C15 6.16286 15.7462 5.41667 16.6667 5.41667C17.5871 5.41667 18.3333 6.16286 18.3333 7.08333C18.3333 8.00381 17.5871 8.75 16.6667 8.75H15V7.08333Z" fill="#2EB67D"/>
    <path d="M14.1667 7.08333C14.1667 8.00381 13.4205 8.75 12.5 8.75C11.5795 8.75 10.8333 8.00381 10.8333 7.08333V2.5C10.8333 1.57952 11.5795 0.833333 12.5 0.833333C13.4205 0.833333 14.1667 1.57952 14.1667 2.5V7.08333Z" fill="#2EB67D"/>
    <path d="M12.5 15C13.4205 15 14.1667 15.7462 14.1667 16.6667C14.1667 17.5871 13.4205 18.3333 12.5 18.3333C11.5795 18.3333 10.8333 17.5871 10.8333 16.6667V15H12.5Z" fill="#ECB22E"/>
    <path d="M12.5 14.1667C11.5795 14.1667 10.8333 13.4205 10.8333 12.5C10.8333 11.5795 11.5795 10.8333 12.5 10.8333H17.0833C18.0038 10.8333 18.75 11.5795 18.75 12.5C18.75 13.4205 18.0038 14.1667 17.0833 14.1667H12.5Z" fill="#ECB22E"/>
  </svg>
);

// Sample tools
const sampleTools: ChatbotTool[] = [
  { id: "web", icon: <WebIcon />, color: "blue" },
  { id: "whatsapp", icon: <WhatsAppIcon />, color: "green" },
  { id: "slack", icon: <SlackIcon />, color: "gray" },
];

// Sample chatbot data matching Figma design
const sampleChatbots: Chatbot[] = [
  {
    id: "1",
    name: "Yassir UX bot",
    description: "Customer Support",
    isActive: true,
    pagesCrawled: 1,
    filesIndexed: 0,
    channels: 0,
    tools: [...sampleTools, { id: "extra1", icon: <WebIcon />, color: "blue" }, { id: "extra2", icon: <WhatsAppIcon />, color: "green" }],
  },
  {
    id: "2",
    name: "Sales Assistant Bot",
    description: "Lead Generation",
    isActive: true,
    pagesCrawled: 24,
    filesIndexed: 12,
    channels: 3,
    tools: [sampleTools[0], sampleTools[1]],
  },
  {
    id: "3",
    name: "FAQ Helper",
    description: "Knowledge Base",
    isActive: false,
    pagesCrawled: 156,
    filesIndexed: 45,
    channels: 1,
    tools: [sampleTools[2]],
  },
  {
    id: "4",
    name: "Technical Support",
    description: "IT Department",
    isActive: true,
    pagesCrawled: 89,
    filesIndexed: 34,
    channels: 2,
    tools: sampleTools,
  },
];

// Default story
export const Default: Story = {
  args: {
    data: sampleChatbots,
    showHeader: true,
  },
};

// Single row (matching Figma exactly)
export const SingleRow: Story = {
  args: {
    data: [sampleChatbots[0]],
    showHeader: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Single row table matching the exact Figma design with status toggle, bot avatar, name, description, and action buttons.",
      },
    },
  },
};

// Interactive with callbacks
export const Interactive: Story = {
  args: {
    data: sampleChatbots,
  },
  render: (args) => {
    const [chatbots, setChatbots] = useState(args.data);

    const handleStatusChange = (chatbot: Chatbot, isActive: boolean) => {
      setChatbots((prev) =>
        prev.map((bot) =>
          bot.id === chatbot.id ? { ...bot, isActive } : bot
        )
      );
    };

    const handleBotClick = (chatbot: Chatbot) => {
      alert(`Clicked on: ${chatbot.name}`);
    };

    const handleEdit = (chatbot: Chatbot) => {
      alert(`Edit: ${chatbot.name}`);
    };

    const handleMoreActions = (chatbot: Chatbot) => {
      alert(`More actions for: ${chatbot.name}`);
    };

    return (
      <ChatbotTable
        {...args}
        data={chatbots}
        onStatusChange={handleStatusChange}
        onBotClick={handleBotClick}
        onEdit={handleEdit}
        onMoreActions={handleMoreActions}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive table with working status toggles, clickable bot names, and action buttons.",
      },
    },
  },
};

// Loading state
export const Loading: Story = {
  args: {
    data: [],
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Loading state with skeleton placeholders.",
      },
    },
  },
};

// Empty state
export const Empty: Story = {
  args: {
    data: [],
    emptyMessage: "No chatbots found. Create your first chatbot to get started.",
  },
  parameters: {
    docs: {
      description: {
        story: "Empty state when there are no chatbots to display.",
      },
    },
  },
};

// Without tools
export const WithoutTools: Story = {
  args: {
    data: sampleChatbots.map((bot) => ({ ...bot, tools: undefined })),
  },
  parameters: {
    docs: {
      description: {
        story: "Table displaying chatbots without any tools configured.",
      },
    },
  },
};

// All inactive
export const AllInactive: Story = {
  args: {
    data: sampleChatbots.map((bot) => ({ ...bot, isActive: false })),
  },
  parameters: {
    docs: {
      description: {
        story: "Table with all chatbots in inactive state.",
      },
    },
  },
};

// Interactive playground
export const Playground: Story = {
  args: {
    data: sampleChatbots,
    isLoading: false,
    showHeader: true,
    emptyMessage: "No chatbots found",
  },
  parameters: {
    docs: {
      description: {
        story: "Use the controls panel to experiment with different table configurations.",
      },
    },
  },
};

// Complete design matrix
export const CompleteMatrix: Story = {
  name: "Complete Design Matrix",
  render: () => {
    const [chatbots, setChatbots] = useState(sampleChatbots);

    const handleStatusChange = (chatbot: Chatbot, isActive: boolean) => {
      setChatbots((prev) =>
        prev.map((bot) =>
          bot.id === chatbot.id ? { ...bot, isActive } : bot
        )
      );
    };

    return (
      <Flex direction="column" gap="10">
        {/* Default Table */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
            Default Table (Interactive)
          </Text>
          <ChatbotTable
            data={chatbots}
            onStatusChange={handleStatusChange}
            onBotClick={(bot) => alert(`Clicked: ${bot.name}`)}
            onEdit={(bot) => alert(`Edit: ${bot.name}`)}
            onMoreActions={(bot) => alert(`More: ${bot.name}`)}
          />
        </Box>

        {/* Single Row */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
            Single Row (Figma Match)
          </Text>
          <ChatbotTable data={[sampleChatbots[0]]} />
        </Box>

        {/* Loading State */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
            Loading State
          </Text>
          <ChatbotTable data={[]} isLoading />
        </Box>

        {/* Empty State */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
            Empty State
          </Text>
          <ChatbotTable data={[]} emptyMessage="No chatbots available" />
        </Box>

        {/* Without Header */}
        <Box>
          <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
            Without Header
          </Text>
          <ChatbotTable data={sampleChatbots.slice(0, 2)} showHeader={false} />
        </Box>
      </Flex>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Complete table matrix showing all variants and states matching the Figma design system.",
      },
    },
  },
};
