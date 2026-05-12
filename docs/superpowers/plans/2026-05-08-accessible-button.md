# AccessibleButton Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a MUI Button wrapper that enforces at least one of `aria-label` or `aria-labelledby` at the TypeScript type level, along with a matching Storybook story.

**Architecture:** A single component file re-exports MUI `Button` with a narrowed prop type. No runtime logic is added. The stories file mirrors `Button.stories.tsx` and adds `aria-label` to default args so all stories satisfy the constraint.

**Tech Stack:** React 19, MUI v9, TypeScript 6, Storybook 10, Vite

---

### Task 1: Create the AccessibleButton component

**Files:**
- Create: `src/stories/AccessibleButton.tsx`

- [ ] **Step 1: Write the component**

Create `src/stories/AccessibleButton.tsx` with the following content:

```tsx
import Button, { ButtonProps } from "@mui/material/Button";

type A11yProps =
  | { "aria-label": string; "aria-labelledby"?: string }
  | { "aria-label"?: string; "aria-labelledby": string };

export type AccessibleButtonProps = Omit<
  ButtonProps,
  "aria-label" | "aria-labelledby"
> &
  A11yProps;

export function AccessibleButton(props: AccessibleButtonProps) {
  return <Button {...props} />;
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`

Expected: No errors. If you see "Cannot find module" errors for MUI, check that `node_modules` is installed (`npm install`).

- [ ] **Step 3: Verify the type constraint works**

Temporarily add this to the bottom of `src/stories/AccessibleButton.tsx` and run `npx tsc --noEmit` again:

```tsx
// @ts-expect-error — neither aria-label nor aria-labelledby provided
const _bad = <AccessibleButton>Click</AccessibleButton>;
```

Expected: TypeScript should be satisfied (the `@ts-expect-error` suppresses the expected error). Remove this line after confirming.

- [ ] **Step 4: Remove the temporary type test, then commit**

```bash
git add src/stories/AccessibleButton.tsx
git commit -m "feat: add AccessibleButton component with required aria label type constraint"
```

---

### Task 2: Create the Storybook story

**Files:**
- Create: `src/stories/AccessibleButton.stories.tsx`

- [ ] **Step 1: Create the stories file**

Create `src/stories/AccessibleButton.stories.tsx` with the following content:

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AccessibleButton } from "./AccessibleButton";

const meta = {
  title: "MUI/AccessibleButton",
  component: AccessibleButton,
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
    "aria-label": "Button",
  },
} satisfies Meta<typeof AccessibleButton>;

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
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`

Expected: No errors.

- [ ] **Step 3: Verify stories appear in Storybook**

Run: `npm run storybook`

Open `http://localhost:6006`. Navigate to **MUI > AccessibleButton**. You should see all 8 story variants listed in the sidebar, and the Controls panel should show `aria-label` and `aria-labelledby` as editable fields.

- [ ] **Step 4: Commit**

```bash
git add src/stories/AccessibleButton.stories.tsx
git commit -m "feat: add AccessibleButton Storybook stories"
```
