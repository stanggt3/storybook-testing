import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const meta = {
  title: 'MUI/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    marks: { control: 'boolean' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    valueLabelDisplay: {
      control: 'select',
      options: ['auto', 'on', 'off'],
    },
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 300, px: 4, py: 3 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: 30,
    min: 0,
    max: 100,
    valueLabelDisplay: 'auto',
  },
};

export const WithMarks: Story = {
  args: {
    defaultValue: 30,
    marks: true,
    step: 10,
    min: 0,
    max: 100,
    valueLabelDisplay: 'auto',
  },
};

const RangeSlider = () => {
  const [value, setValue] = useState<number[]>([20, 60]);
  return (
    <Slider
      value={value}
      onChange={(_, newValue) => setValue(newValue as number[])}
      valueLabelDisplay="auto"
      min={0}
      max={100}
      getAriaLabel={(index) => (index === 0 ? 'Min value' : 'Max value')}
    />
  );
};

export const Range: Story = {
  parameters: { controls: { disable: true } },
  render: () => <RangeSlider />,
};

export const Disabled: Story = {
  args: {
    defaultValue: 30,
    disabled: true,
    min: 0,
    max: 100,
  },
};
