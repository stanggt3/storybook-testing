import type { Meta, StoryObj } from "@storybook/react-vite";
import { IlButton } from "../Components/Button/IlButton";

const meta = {
  title: "IL/IlButton",
  component: IlButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["contained", "outlined", "text"],
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    color: {
      control: "select",
      options: ["primary", "secondary", "error", "warning", "success", "info"],
    },
    disabled: { control: "boolean" },
    children: { control: "text" },
    "aria-label": { control: "text" },
    "aria-labelledby": { control: "text" },
  },
  args: {
    children: "Button",
    variant: "contained",
    size: "medium",
    color: "primary",
    disabled: false,
    "aria-label": "Submit form",
  },
} satisfies Meta<typeof IlButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Contained: Story = {
  args: { variant: "contained" },
};

export const Outlined: Story = {
  args: { variant: "outlined" },
};

export const Text: Story = {
  args: { variant: "text" },
};

export const Small: Story = {
  args: { size: "small" },
};

export const Large: Story = {
  args: { size: "large" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Secondary: Story = {
  args: { color: "secondary", variant: "contained" },
};

export const ErrorColor: Story = {
  args: { color: "error", variant: "contained" },
};
