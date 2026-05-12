import type { Meta, StoryObj } from '@storybook/react-vite';
import TextField from '@mui/material/TextField';

const meta = {
  title: 'MUI/TextField',
  component: TextField,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outlined', 'filled', 'standard'],
    },
    disabled: { control: 'boolean' },
    error: { control: 'boolean' },
    multiline: { control: 'boolean' },
    label: { control: 'text' },
    helperText: { control: 'text' },
    placeholder: { control: 'text' },
    rows: { control: { type: 'number', min: 1 }, if: { arg: 'multiline' } },
  },
  args: {
    label: 'Label',
    variant: 'outlined',
    disabled: false,
    error: false,
    multiline: false,
    placeholder: 'Placeholder',
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Outlined: Story = {
  args: { variant: 'outlined' },
};

export const Filled: Story = {
  args: { variant: 'filled' },
};

export const Standard: Story = {
  args: { variant: 'standard' },
};

export const WithError: Story = {
  args: {
    error: true,
    helperText: 'This field is required.',
    label: 'Email',
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Multiline: Story = {
  args: {
    multiline: true,
    rows: 4,
    label: 'Message',
    placeholder: 'Type your message...',
  },
};
