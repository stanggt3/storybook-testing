import type { Meta, StoryObj } from '@storybook/react-vite';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';

const meta = {
  title: 'MUI/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
    color: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'error', 'info', 'success', 'warning'],
    },
  },
  args: {
    disabled: false,
    defaultChecked: false,
    color: 'primary',
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Colors: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack direction="row" spacing={1}>
      {(['primary', 'secondary', 'error', 'warning', 'success', 'info'] as const).map(
        (color) => (
          <Switch
            key={color}
            defaultChecked
            color={color}
            inputProps={{ 'aria-label': color }}
          />
        )
      )}
    </Stack>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
};

export const WithLabel: Story = {
  render: (args) => (
    <FormControlLabel
      control={<Switch {...args} />}
      label="Enable notifications"
    />
  ),
};
