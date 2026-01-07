import type { Preview } from "@storybook/react-vite";
import React from "react";
import { Provider } from "../src/components/ui/provider";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1a1a2e" },
        { name: "gray", value: "#f8f9fa" },
      ],
    },
  },
  decorators: [
    (Story) => (
      <Provider>
        <div style={{ padding: "2rem" }}>
          <Story />
        </div>
      </Provider>
    ),
  ],
};

export default preview;





