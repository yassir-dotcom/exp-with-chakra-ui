import type { Meta, StoryObj } from "@storybook/react-vite";
import { Flex, Box, Text } from "@chakra-ui/react";
import { Button } from "./Button";
import { ButtonGroup } from "./ButtonGroup";

const meta: Meta<typeof Button> = {
  title: "Design System/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A versatile button component matching the Figma design system. Features multiple hierarchy levels (Primary, Secondary, Tertiary, Link Gray, Link Color), three sizes, and comprehensive state management.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "tertiary", "linkGray", "linkColor"],
      description: "Button hierarchy/variant",
      table: {
        defaultValue: { summary: "primary" },
      },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the button",
      table: {
        defaultValue: { summary: "md" },
      },
    },
    isLoading: {
      control: "boolean",
      description: "Whether the button is in a loading state",
    },
    loadingText: {
      control: "text",
      description: "Text to display when loading",
    },
    disabled: {
      control: "boolean",
      description: "Whether the button is disabled",
    },
    fullWidth: {
      control: "boolean",
      description: "Whether the button should take full width",
    },
    iconOnly: {
      control: "boolean",
      description: "Icon-only button mode",
    },
    children: {
      control: "text",
      description: "Button content",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Circle Icon Component (matching Figma)
const CircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.67" />
  </svg>
);

// Default button
export const Default: Story = {
  args: {
    children: "Button CTA",
    variant: "primary",
    size: "md",
    groupPosition: "none",
    disabled: false,
    iconOnly: false,
    fullWidth: false
  },
};

// All Variants - Primary
export const Primary: Story = {
  name: "Primary Buttons",
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Default
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" size="sm">Button CTA</Button>
          <Button variant="primary" size="md">Button CTA</Button>
          <Button variant="primary" size="lg">Button CTA</Button>
          <Button variant="primary" size="sm" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="primary" size="md" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="primary" size="lg" iconOnly leftIcon={<CircleIcon />} />
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Disabled
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" size="sm" disabled>Button CTA</Button>
          <Button variant="primary" size="md" disabled>Button CTA</Button>
          <Button variant="primary" size="lg" disabled>Button CTA</Button>
          <Button variant="primary" size="sm" iconOnly leftIcon={<CircleIcon />} disabled />
          <Button variant="primary" size="md" iconOnly leftIcon={<CircleIcon />} disabled />
          <Button variant="primary" size="lg" iconOnly leftIcon={<CircleIcon />} disabled />
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Primary buttons with solid blue background (#3658d8). Used for main actions.",
      },
    },
  },
};

// Secondary Gray
export const Secondary: Story = {
  name: "Secondary Gray Buttons",
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Default
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="secondary" size="sm">Button CTA</Button>
          <Button variant="secondary" size="md">Button CTA</Button>
          <Button variant="secondary" size="lg">Button CTA</Button>
          <Button variant="secondary" size="sm" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="secondary" size="md" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="secondary" size="lg" iconOnly leftIcon={<CircleIcon />} />
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Disabled
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="secondary" size="sm" disabled>Button CTA</Button>
          <Button variant="secondary" size="md" disabled>Button CTA</Button>
          <Button variant="secondary" size="lg" disabled>Button CTA</Button>
          <Button variant="secondary" size="sm" iconOnly leftIcon={<CircleIcon />} disabled />
          <Button variant="secondary" size="md" iconOnly leftIcon={<CircleIcon />} disabled />
          <Button variant="secondary" size="lg" iconOnly leftIcon={<CircleIcon />} disabled />
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Secondary gray buttons with white background and subtle border. Used for secondary actions.",
      },
    },
  },
};

// Tertiary Gray
export const Tertiary: Story = {
  args: {
    children: ""
  },

  name: "Tertiary Gray Buttons",

  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Default
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="tertiary" size="sm">Button CTA</Button>
          <Button variant="tertiary" size="md">Button CTA</Button>
          <Button variant="tertiary" size="lg">Button CTA</Button>
          <Button variant="tertiary" size="sm" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="tertiary" size="md" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="tertiary" size="lg" iconOnly leftIcon={<CircleIcon />} />
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Disabled
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="tertiary" size="sm" disabled>Button CTA</Button>
          <Button variant="tertiary" size="md" disabled>Button CTA</Button>
          <Button variant="tertiary" size="lg" disabled>Button CTA</Button>
          <Button variant="tertiary" size="sm" iconOnly leftIcon={<CircleIcon />} disabled />
          <Button variant="tertiary" size="md" iconOnly leftIcon={<CircleIcon />} disabled />
          <Button variant="tertiary" size="lg" iconOnly leftIcon={<CircleIcon />} disabled />
        </Flex>
      </Box>
    </Flex>
  ),

  parameters: {
    docs: {
      description: {
        story: "Tertiary gray buttons with no background (ghost style). Used for less prominent actions.",
      },
    },
  }
};

// Link Gray
export const LinkGray: Story = {
  name: "Link Gray Buttons",
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Default
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="linkGray" size="sm">Button CTA</Button>
          <Button variant="linkGray" size="md">Button CTA</Button>
          <Button variant="linkGray" size="lg">Button CTA</Button>
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Disabled
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="linkGray" size="sm" disabled>Button CTA</Button>
          <Button variant="linkGray" size="md" disabled>Button CTA</Button>
          <Button variant="linkGray" size="lg" disabled>Button CTA</Button>
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Link style buttons with gray text. Used for inline actions and navigation.",
      },
    },
  },
};

// Link Color
export const LinkColor: Story = {
  name: "Link Color Buttons",
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Default
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="linkColor" size="sm">Button CTA</Button>
          <Button variant="linkColor" size="md">Button CTA</Button>
          <Button variant="linkColor" size="lg">Button CTA</Button>
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Disabled
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="linkColor" size="sm" disabled>Button CTA</Button>
          <Button variant="linkColor" size="md" disabled>Button CTA</Button>
          <Button variant="linkColor" size="lg" disabled>Button CTA</Button>
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Link style buttons with brand color text (#203582). Used for prominent inline actions.",
      },
    },
  },
};

// All Sizes
export const Sizes: Story = {
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Small (Sm)
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" size="sm">Button CTA</Button>
          <Button variant="secondary" size="sm">Button CTA</Button>
          <Button variant="tertiary" size="sm">Button CTA</Button>
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Medium (Md)
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" size="md">Button CTA</Button>
          <Button variant="secondary" size="md">Button CTA</Button>
          <Button variant="tertiary" size="md">Button CTA</Button>
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Large (Lg)
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" size="lg">Button CTA</Button>
          <Button variant="secondary" size="lg">Button CTA</Button>
          <Button variant="tertiary" size="lg">Button CTA</Button>
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Available button sizes: Small (36px), Medium (40px), and Large (44px).",
      },
    },
  },
};

// Icon Only Buttons
export const IconOnly: Story = {
  name: "Icon Only Buttons",
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Primary
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" size="sm" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="primary" size="md" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="primary" size="lg" iconOnly leftIcon={<CircleIcon />} />
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Secondary
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="secondary" size="sm" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="secondary" size="md" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="secondary" size="lg" iconOnly leftIcon={<CircleIcon />} />
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Tertiary
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="tertiary" size="sm" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="tertiary" size="md" iconOnly leftIcon={<CircleIcon />} />
          <Button variant="tertiary" size="lg" iconOnly leftIcon={<CircleIcon />} />
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Icon-only buttons for compact UI elements.",
      },
    },
  },
};

// With Icons
export const WithIcons: Story = {
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Left Icon
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" leftIcon={<CircleIcon />}>Button CTA</Button>
          <Button variant="secondary" leftIcon={<CircleIcon />}>Button CTA</Button>
          <Button variant="tertiary" leftIcon={<CircleIcon />}>Button CTA</Button>
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Right Icon
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" rightIcon={<CircleIcon />}>Button CTA</Button>
          <Button variant="secondary" rightIcon={<CircleIcon />}>Button CTA</Button>
          <Button variant="tertiary" rightIcon={<CircleIcon />}>Button CTA</Button>
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Both Icons
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" leftIcon={<CircleIcon />} rightIcon={<CircleIcon />}>Button CTA</Button>
          <Button variant="secondary" leftIcon={<CircleIcon />} rightIcon={<CircleIcon />}>Button CTA</Button>
          <Button variant="tertiary" leftIcon={<CircleIcon />} rightIcon={<CircleIcon />}>Button CTA</Button>
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Buttons can include icons on the left, right, or both sides.",
      },
    },
  },
};

// Loading States
export const Loading: Story = {
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Loading (No Text)
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" isLoading>Button CTA</Button>
          <Button variant="secondary" isLoading>Button CTA</Button>
          <Button variant="tertiary" isLoading>Button CTA</Button>
        </Flex>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Loading (With Text)
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <Button variant="primary" isLoading loadingText="Loading...">Button CTA</Button>
          <Button variant="secondary" isLoading loadingText="Processing...">Button CTA</Button>
          <Button variant="tertiary" isLoading loadingText="Saving...">Button CTA</Button>
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Loading states with optional loading text.",
      },
    },
  },
};

// Full Width
export const FullWidth: Story = {
  render: () => (
    <Box w="320px">
      <Flex direction="column" gap="3">
        <Button variant="primary" fullWidth>Primary Full Width</Button>
        <Button variant="secondary" fullWidth>Secondary Full Width</Button>
        <Button variant="tertiary" fullWidth>Tertiary Full Width</Button>
      </Flex>
    </Box>
  ),
  parameters: {
    docs: {
      description: {
        story: "Buttons can expand to fill the full width of their container.",
      },
    },
  },
};

// Interactive playground
export const Playground: Story = {
  args: {
    children: "Button CTA",
    variant: "primary",
    size: "md",
    isLoading: false,
    disabled: false,
    fullWidth: false,
    iconOnly: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Use the controls panel to experiment with different button configurations.",
      },
    },
  },
};

// Complete Design System Matrix
export const CompleteMatrix: Story = {
  name: "Complete Design Matrix",
  render: () => (
    <Flex direction="column" gap="10">
      {/* Primary */}
      <Box>
        <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
          Primary
        </Text>
        <Flex direction="column" gap="4">
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Default</Text>
            <Button variant="primary" size="sm">Button CTA</Button>
            <Button variant="primary" size="md">Button CTA</Button>
            <Button variant="primary" size="lg">Button CTA</Button>
            <Button variant="primary" size="sm" iconOnly leftIcon={<CircleIcon />} />
            <Button variant="primary" size="md" iconOnly leftIcon={<CircleIcon />} />
            <Button variant="primary" size="lg" iconOnly leftIcon={<CircleIcon />} />
          </Flex>
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Disabled</Text>
            <Button variant="primary" size="sm" disabled>Button CTA</Button>
            <Button variant="primary" size="md" disabled>Button CTA</Button>
            <Button variant="primary" size="lg" disabled>Button CTA</Button>
            <Button variant="primary" size="sm" iconOnly leftIcon={<CircleIcon />} disabled />
            <Button variant="primary" size="md" iconOnly leftIcon={<CircleIcon />} disabled />
            <Button variant="primary" size="lg" iconOnly leftIcon={<CircleIcon />} disabled />
          </Flex>
        </Flex>
      </Box>

      {/* Secondary */}
      <Box>
        <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
          Secondary Gray
        </Text>
        <Flex direction="column" gap="4">
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Default</Text>
            <Button variant="secondary" size="sm">Button CTA</Button>
            <Button variant="secondary" size="md">Button CTA</Button>
            <Button variant="secondary" size="lg">Button CTA</Button>
            <Button variant="secondary" size="sm" iconOnly leftIcon={<CircleIcon />} />
            <Button variant="secondary" size="md" iconOnly leftIcon={<CircleIcon />} />
            <Button variant="secondary" size="lg" iconOnly leftIcon={<CircleIcon />} />
          </Flex>
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Disabled</Text>
            <Button variant="secondary" size="sm" disabled>Button CTA</Button>
            <Button variant="secondary" size="md" disabled>Button CTA</Button>
            <Button variant="secondary" size="lg" disabled>Button CTA</Button>
            <Button variant="secondary" size="sm" iconOnly leftIcon={<CircleIcon />} disabled />
            <Button variant="secondary" size="md" iconOnly leftIcon={<CircleIcon />} disabled />
            <Button variant="secondary" size="lg" iconOnly leftIcon={<CircleIcon />} disabled />
          </Flex>
        </Flex>
      </Box>

      {/* Tertiary */}
      <Box>
        <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
          Tertiary Gray
        </Text>
        <Flex direction="column" gap="4">
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Default</Text>
            <Button variant="tertiary" size="sm">Button CTA</Button>
            <Button variant="tertiary" size="md">Button CTA</Button>
            <Button variant="tertiary" size="lg">Button CTA</Button>
            <Button variant="tertiary" size="sm" iconOnly leftIcon={<CircleIcon />} />
            <Button variant="tertiary" size="md" iconOnly leftIcon={<CircleIcon />} />
            <Button variant="tertiary" size="lg" iconOnly leftIcon={<CircleIcon />} />
          </Flex>
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Disabled</Text>
            <Button variant="tertiary" size="sm" disabled>Button CTA</Button>
            <Button variant="tertiary" size="md" disabled>Button CTA</Button>
            <Button variant="tertiary" size="lg" disabled>Button CTA</Button>
            <Button variant="tertiary" size="sm" iconOnly leftIcon={<CircleIcon />} disabled />
            <Button variant="tertiary" size="md" iconOnly leftIcon={<CircleIcon />} disabled />
            <Button variant="tertiary" size="lg" iconOnly leftIcon={<CircleIcon />} disabled />
          </Flex>
        </Flex>
      </Box>

      {/* Link Gray */}
      <Box>
        <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
          Link Gray
        </Text>
        <Flex direction="column" gap="4">
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Default</Text>
            <Button variant="linkGray" size="sm">Button CTA</Button>
            <Button variant="linkGray" size="md">Button CTA</Button>
            <Button variant="linkGray" size="lg">Button CTA</Button>
          </Flex>
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Disabled</Text>
            <Button variant="linkGray" size="sm" disabled>Button CTA</Button>
            <Button variant="linkGray" size="md" disabled>Button CTA</Button>
            <Button variant="linkGray" size="lg" disabled>Button CTA</Button>
          </Flex>
        </Flex>
      </Box>

      {/* Link Color */}
      <Box>
        <Text fontWeight="semibold" mb="4" fontSize="lg" color="gray.800">
          Link Color
        </Text>
        <Flex direction="column" gap="4">
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Default</Text>
            <Button variant="linkColor" size="sm">Button CTA</Button>
            <Button variant="linkColor" size="md">Button CTA</Button>
            <Button variant="linkColor" size="lg">Button CTA</Button>
          </Flex>
          <Flex gap="4" wrap="wrap" align="center">
            <Text w="80px" fontSize="sm" color="gray.500">Disabled</Text>
            <Button variant="linkColor" size="sm" disabled>Button CTA</Button>
            <Button variant="linkColor" size="md" disabled>Button CTA</Button>
            <Button variant="linkColor" size="lg" disabled>Button CTA</Button>
          </Flex>
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Complete button matrix showing all variants, sizes, and states matching the Figma design system.",
      },
    },
  },
};

// Dots vertical icon for button group demo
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

// Button Group Stories
export const ButtonGroupBasic: Story = {
  name: "Button Group",
  render: () => (
    <Flex direction="column" gap="6">
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Two Buttons (Edit + More Actions)
        </Text>
        <ButtonGroup>
          <Button variant="secondary" size="sm">Edit</Button>
          <Button variant="secondary" size="sm" iconOnly leftIcon={<DotsVerticalIcon />} aria-label="More actions" />
        </ButtonGroup>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Three Buttons
        </Text>
        <ButtonGroup>
          <Button variant="secondary" size="sm">Save</Button>
          <Button variant="secondary" size="sm">Cancel</Button>
          <Button variant="secondary" size="sm" iconOnly leftIcon={<DotsVerticalIcon />} aria-label="More actions" />
        </ButtonGroup>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Primary Variant
        </Text>
        <ButtonGroup>
          <Button variant="primary" size="sm">Confirm</Button>
          <Button variant="primary" size="sm" iconOnly leftIcon={<CircleIcon />} aria-label="More" />
        </ButtonGroup>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="medium" mb="3" color="gray.500">
          Different Sizes
        </Text>
        <Flex gap="4" wrap="wrap" align="center">
          <ButtonGroup>
            <Button variant="secondary" size="sm">Edit</Button>
            <Button variant="secondary" size="sm" iconOnly leftIcon={<DotsVerticalIcon />} />
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="secondary" size="md">Edit</Button>
            <Button variant="secondary" size="md" iconOnly leftIcon={<DotsVerticalIcon />} />
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="secondary" size="lg">Edit</Button>
            <Button variant="secondary" size="lg" iconOnly leftIcon={<DotsVerticalIcon />} />
          </ButtonGroup>
        </Flex>
      </Box>
    </Flex>
  ),
  parameters: {
    docs: {
      description: {
        story: "Button groups allow you to combine multiple buttons into a single visual unit. Buttons are automatically styled with correct border-radius based on their position (first, middle, last).",
      },
    },
  },
};
