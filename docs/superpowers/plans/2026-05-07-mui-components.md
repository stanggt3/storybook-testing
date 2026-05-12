# MUI Components Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add MUI v9 Button, Accordion, TextField, Slider, and Switch stories to Storybook with a global light/dark theme toggle.

**Architecture:** Convert `.storybook/preview.ts` to `preview.tsx`, add a `ThemeProvider` decorator driven by a `colorScheme` global toolbar item. Each component gets its own `.stories.tsx` file importing MUI components directly (no wrapper files). The existing custom Button component and its CSS are deleted.

**Tech Stack:** React 19, MUI v9, Storybook 10, `@storybook/react-vite`, TypeScript 6

---

## File Map

| Action | Path | Responsibility |
|---|---|---|
| Create | `.storybook/preview.tsx` | ThemeProvider decorator + globalTypes toolbar |
| Delete | `.storybook/preview.ts` | Replaced by preview.tsx |
| Delete | `src/stories/Button.tsx` | Custom non-MUI button (replaced) |
| Delete | `src/stories/button.css` | Styles for deleted button |
| Create | `src/stories/Button.stories.tsx` | MUI Button stories |
| Create | `src/stories/Accordion.stories.tsx` | MUI Accordion stories |
| Create | `src/stories/TextField.stories.tsx` | MUI TextField stories |
| Create | `src/stories/Slider.stories.tsx` | MUI Slider stories |
| Create | `src/stories/Switch.stories.tsx` | MUI Switch stories |

---

## Task 1: Set up ThemeProvider decorator

**Files:**
- Create: `.storybook/preview.tsx`
- Delete: `.storybook/preview.ts`

- [ ] **Step 1: Create `.storybook/preview.tsx`**

```tsx
import React from 'react';
import type { Preview, Decorator } from '@storybook/react-vite';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

const lightTheme = createTheme({ palette: { mode: 'light' } });
const darkTheme = createTheme({ palette: { mode: 'dark' } });

const withMuiTheme: Decorator = (Story, context) => {
  const theme = context.globals.colorScheme === 'dark' ? darkTheme : lightTheme;
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Story />
    </ThemeProvider>
  );
};

const preview: Preview = {
  globalTypes: {
    colorScheme: {
      description: 'MUI color scheme',
      toolbar: {
        title: 'Color Scheme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    colorScheme: 'light',
  },
  decorators: [withMuiTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;
```

- [ ] **Step 2: Delete `.storybook/preview.ts`**

```powershell
Remove-Item .storybook\preview.ts
```

- [ ] **Step 3: Type-check**

```powershell
npx tsc --noEmit
```

Expected: no errors (warnings about unused vars in other files are acceptable).

- [ ] **Step 4: Commit**

```powershell
git add .storybook/preview.tsx
git rm .storybook/preview.ts
git commit -m "feat: add MUI ThemeProvider decorator with light/dark toggle"
```

---

## Task 2: Delete custom Button component

**Files:**
- Delete: `src/stories/Button.tsx`
- Delete: `src/stories/button.css`

- [ ] **Step 1: Delete the files**

```powershell
Remove-Item src\stories\Button.tsx
Remove-Item src\stories\button.css
```

- [ ] **Step 2: Commit**

```powershell
git rm src/stories/Button.tsx src/stories/button.css
git commit -m "chore: remove custom Button component (replaced by MUI)"
```

---

## Task 3: MUI Button stories

**Files:**
- Create: `src/stories/Button.stories.tsx`

- [ ] **Step 1: Create `src/stories/Button.stories.tsx`**

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import Button from '@mui/material/Button';

const meta = {
  title: 'MUI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['contained', 'outlined', 'text'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'error', 'warning', 'success', 'info'],
    },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: 'Button',
    variant: 'contained',
    size: 'medium',
    color: 'primary',
    disabled: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Contained: Story = {
  args: { variant: 'contained' },
};

export const Outlined: Story = {
  args: { variant: 'outlined' },
};

export const Text: Story = {
  args: { variant: 'text' },
};

export const Small: Story = {
  args: { size: 'small' },
};

export const Large: Story = {
  args: { size: 'large' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Secondary: Story = {
  args: { color: 'secondary', variant: 'contained' },
};

export const ErrorColor: Story = {
  args: { color: 'error', variant: 'contained' },
};
```

- [ ] **Step 2: Type-check**

```powershell
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```powershell
git add src/stories/Button.stories.tsx
git commit -m "feat: add MUI Button stories"
```

---

## Task 4: MUI Accordion stories

**Files:**
- Create: `src/stories/Accordion.stories.tsx`

- [ ] **Step 1: Create `src/stories/Accordion.stories.tsx`**

```tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const meta = {
  title: 'MUI/Accordion',
  component: Accordion,
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography>Accordion Panel</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Typography>
          Content inside the accordion panel. Click the header to collapse.
        </Typography>
      </AccordionDetails>
    </Accordion>
  ),
};

export const MultipleExpanded: Story = {
  render: () => (
    <>
      {(['Panel 1', 'Panel 2', 'Panel 3'] as const).map((label) => (
        <Accordion key={label} defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{label}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>Content for {label}.</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </>
  ),
};

export const WithDisabledPanel: Story = {
  render: () => (
    <>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Panel 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>Content for panel 1.</Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Panel 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>Content for panel 2.</Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion disabled>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Panel 3 (Disabled)</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>This panel cannot be expanded.</Typography>
        </AccordionDetails>
      </Accordion>
    </>
  ),
};
```

- [ ] **Step 2: Type-check**

```powershell
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```powershell
git add src/stories/Accordion.stories.tsx
git commit -m "feat: add MUI Accordion stories"
```

---

## Task 5: MUI TextField stories

**Files:**
- Create: `src/stories/TextField.stories.tsx`

- [ ] **Step 1: Create `src/stories/TextField.stories.tsx`**

```tsx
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
```

- [ ] **Step 2: Type-check**

```powershell
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```powershell
git add src/stories/TextField.stories.tsx
git commit -m "feat: add MUI TextField stories"
```

---

## Task 6: MUI Slider stories

**Files:**
- Create: `src/stories/Slider.stories.tsx`

- [ ] **Step 1: Create `src/stories/Slider.stories.tsx`**

```tsx
import React, { useState } from 'react';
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

export const Range: Story = {
  render: () => {
    const [value, setValue] = useState<number[]>([20, 60]);
    return (
      <Slider
        value={value}
        onChange={(_, newValue) => setValue(newValue as number[])}
        valueLabelDisplay="auto"
        min={0}
        max={100}
      />
    );
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: 30,
    disabled: true,
    min: 0,
    max: 100,
  },
};
```

- [ ] **Step 2: Type-check**

```powershell
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```powershell
git add src/stories/Slider.stories.tsx
git commit -m "feat: add MUI Slider stories"
```

---

## Task 7: MUI Switch stories

**Files:**
- Create: `src/stories/Switch.stories.tsx`

- [ ] **Step 1: Create `src/stories/Switch.stories.tsx`**

```tsx
import React from 'react';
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
  render: () => (
    <Stack direction="row" spacing={1}>
      {(['primary', 'secondary', 'error', 'warning', 'success', 'info'] as const).map(
        (color) => (
          <Switch key={color} defaultChecked color={color} />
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
  render: () => (
    <FormControlLabel
      control={<Switch defaultChecked color="primary" />}
      label="Enable notifications"
    />
  ),
};
```

- [ ] **Step 2: Type-check**

```powershell
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```powershell
git add src/stories/Switch.stories.tsx
git commit -m "feat: add MUI Switch stories"
```

---

## Task 8: Final verification

- [ ] **Step 1: Start Storybook**

```powershell
npm run storybook
```

Expected: Storybook opens on `http://localhost:6006`. Verify:
- Toolbar shows a "Color Scheme" globe icon with Light/Dark options
- `MUI/Button` → 8 stories, all render correctly, controls panel works
- `MUI/Accordion` → 3 stories, panels expand/collapse
- `MUI/TextField` → 6 stories, all variants visible
- `MUI/Slider` → 4 stories, Range story is interactive
- `MUI/Switch` → 6 stories, Colors story shows all color variants
- Toggling Light/Dark changes the background and MUI theme across all stories
- Existing `Example/Header` and `Example/Page` stories still work

- [ ] **Step 2: Final commit (if any cleanup needed)**

```powershell
git add -A
git commit -m "chore: final cleanup after MUI stories"
```
