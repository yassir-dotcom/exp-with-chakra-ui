import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A flexible input field component with multiple variants, sizes, and customization options. Built with Chakra UI and styled to match the Figma design system.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "filled", "focus", "disabled", "error"],
      description: "Visual style variant of the input",
      table: {
        defaultValue: { summary: "default" },
      },
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "Size of the input field",
      table: {
        defaultValue: { summary: "lg" },
      },
    },
    showLabel: {
      control: { type: "boolean" },
      description: "Show label above input",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    label: {
      control: { type: "text" },
      description: "Label text",
      table: {
        defaultValue: { summary: "Email" },
      },
    },
    isRequired: {
      control: { type: "boolean" },
      description: "Show required asterisk after label",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    showHint: {
      control: { type: "boolean" },
      description: "Show hint text below input",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    hintText: {
      control: { type: "text" },
      description: "Hint text content",
      table: {
        defaultValue: { summary: "Hint text" },
      },
    },
    showHelpIcon: {
      control: { type: "boolean" },
      description: "Show help icon inside input",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    showLeftIcon: {
      control: { type: "boolean" },
      description: "Show left icon",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    showRightIcon: {
      control: { type: "boolean" },
      description: "Show right icon",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text",
      table: {
        defaultValue: { summary: "olivia@untitledui.com" },
      },
    },
    errorMessage: {
      control: { type: "text" },
      description: "Error message (sets variant to error)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Disable the input",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    fullWidth: {
      control: { type: "boolean" },
      description: "Make input take full width",
      table: {
        defaultValue: { summary: "false" },
      },
    },
  },
  args: {
    variant: "default",
    size: "lg",
    showLabel: true,
    label: "Email",
    isRequired: true,
    showHint: true,
    hintText: "Hint text",
    showHelpIcon: false,
    showLeftIcon: false,
    showRightIcon: false,
    placeholder: "olivia@untitledui.com",
    disabled: false,
    fullWidth: false,
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

// ============================================
// Default Stories by Variant
// ============================================

export const Default: Story = {
  args: {
    variant: "default",
  },
};

export const Filled: Story = {
  args: {
    variant: "filled",
    defaultValue: "olivia@untitledui.com",
  },
};

export const Focus: Story = {
  args: {
    variant: "focus",
  },
};

export const Disabled: Story = {
  args: {
    variant: "disabled",
    defaultValue: "olivia@untitledui.com",
  },
};

export const Error: Story = {
  args: {
    variant: "error",
    errorMessage: "Please enter a valid email address",
    defaultValue: "invalid-email",
  },
};

// ============================================
// Size Variants
// ============================================

export const SizeSmall: Story = {
  args: {
    size: "sm",
    label: "Small Input",
  },
};

export const SizeMedium: Story = {
  args: {
    size: "md",
    label: "Medium Input",
  },
};

export const SizeLarge: Story = {
  args: {
    size: "lg",
    label: "Large Input",
  },
};

// ============================================
// With Icons
// ============================================

export const WithLeftIcon: Story = {
  args: {
    showLeftIcon: true,
    label: "Search",
    placeholder: "Search...",
  },
};

export const WithRightIcon: Story = {
  args: {
    showRightIcon: true,
    label: "Password",
    placeholder: "Enter password",
  },
};

export const WithBothIcons: Story = {
  args: {
    showLeftIcon: true,
    showRightIcon: true,
    label: "Search",
    placeholder: "Search...",
  },
};

export const WithHelpIcon: Story = {
  args: {
    showHelpIcon: true,
    label: "Email",
    hintText: "We'll never share your email",
  },
};

export const WithAllIcons: Story = {
  args: {
    showLeftIcon: true,
    showRightIcon: true,
    showHelpIcon: true,
    label: "Complete Example",
  },
};

// ============================================
// Label & Hint Variations
// ============================================

export const WithoutLabel: Story = {
  args: {
    showLabel: false,
    placeholder: "Enter your email",
  },
};

export const WithoutHint: Story = {
  args: {
    showHint: false,
    label: "Email",
  },
};

export const WithoutLabelAndHint: Story = {
  args: {
    showLabel: false,
    showHint: false,
    placeholder: "Enter your email",
  },
};

export const NotRequired: Story = {
  args: {
    isRequired: false,
    label: "Nickname (optional)",
    hintText: "This field is optional",
  },
};

export const CustomLabel: Story = {
  args: {
    label: "Username",
    hintText: "Choose a unique username",
    placeholder: "johndoe123",
  },
};

// ============================================
// All Sizes Showcase
// ============================================

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <InputField size="sm" label="Small (sm)" hintText="Small size input" />
      <InputField size="md" label="Medium (md)" hintText="Medium size input" />
      <InputField size="lg" label="Large (lg)" hintText="Large size input" />
    </div>
  ),
};

// ============================================
// All Variants Showcase
// ============================================

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <InputField variant="default" label="Default" hintText="Default state" />
      <InputField
        variant="filled"
        label="Filled"
        defaultValue="olivia@untitledui.com"
        hintText="With value entered"
      />
      <InputField variant="focus" label="Focus" hintText="Focused state" />
      <InputField
        variant="disabled"
        label="Disabled"
        defaultValue="olivia@untitledui.com"
        hintText="Disabled state"
      />
      <InputField
        variant="error"
        label="Error"
        errorMessage="This field has an error"
        defaultValue="invalid"
      />
    </div>
  ),
};

// ============================================
// All Sizes with All Variants
// ============================================

export const SizeVariantMatrix: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "32px" }}>
      {/* Small Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>Small (sm)</h3>
        <InputField size="sm" variant="default" label="Default" />
        <InputField size="sm" variant="filled" label="Filled" defaultValue="value" />
        <InputField size="sm" variant="focus" label="Focus" />
        <InputField size="sm" variant="disabled" label="Disabled" defaultValue="value" />
        <InputField size="sm" variant="error" label="Error" errorMessage="Error text" />
      </div>
      {/* Medium Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>Medium (md)</h3>
        <InputField size="md" variant="default" label="Default" />
        <InputField size="md" variant="filled" label="Filled" defaultValue="value" />
        <InputField size="md" variant="focus" label="Focus" />
        <InputField size="md" variant="disabled" label="Disabled" defaultValue="value" />
        <InputField size="md" variant="error" label="Error" errorMessage="Error text" />
      </div>
      {/* Large Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>Large (lg)</h3>
        <InputField size="lg" variant="default" label="Default" />
        <InputField size="lg" variant="filled" label="Filled" defaultValue="value" />
        <InputField size="lg" variant="focus" label="Focus" />
        <InputField size="lg" variant="disabled" label="Disabled" defaultValue="value" />
        <InputField size="lg" variant="error" label="Error" errorMessage="Error text" />
      </div>
    </div>
  ),
};

// ============================================
// Real World Examples
// ============================================

export const LoginForm: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "320px" }}>
      <InputField
        label="Email"
        placeholder="Enter your email"
        hintText="We'll never share your email"
        showLeftIcon={true}
      />
      <InputField
        label="Password"
        placeholder="Enter your password"
        hintText="Minimum 8 characters"
        showRightIcon={true}
        type="password"
      />
    </div>
  ),
};

export const FormWithErrors: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "320px" }}>
      <InputField
        label="Email"
        defaultValue="not-an-email"
        errorMessage="Please enter a valid email address"
      />
      <InputField
        label="Password"
        type="password"
        defaultValue="123"
        errorMessage="Password must be at least 8 characters"
      />
    </div>
  ),
};

export const SearchInput: Story = {
  args: {
    showLabel: false,
    showHint: false,
    showLeftIcon: true,
    placeholder: "Search...",
    size: "md",
  },
};

export const FullWidthInput: Story = {
  args: {
    fullWidth: true,
    label: "Full Width Input",
    hintText: "This input takes the full width of its container",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "500px" }}>
        <Story />
      </div>
    ),
  ],
};

// ============================================
// Interactive Example
// ============================================

export const Interactive: Story = {
  args: {
    variant: "default",
    size: "lg",
    showLabel: true,
    label: "Email",
    isRequired: true,
    showHint: true,
    hintText: "Enter your email address",
    showHelpIcon: true,
    showLeftIcon: false,
    showRightIcon: false,
    placeholder: "olivia@untitledui.com",
  },
};

