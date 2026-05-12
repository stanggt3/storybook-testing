# MUI Components Storybook Design

**Date:** 2026-05-07  
**Status:** Approved

## Overview

Add MUI v9 component stories to the existing Storybook project. Five components: Button, Accordion, TextField, Slider, Switch. Replace the existing custom Button with an MUI version. Add a global light/dark theme toggle via a Storybook toolbar decorator.

## Theme Setup

`preview.ts` gains:
- Two `createTheme` objects: `lightTheme` (mode: `light`) and `darkTheme` (mode: `dark`)
- A `globalTypes.colorScheme` toolbar item with Light/Dark options, defaulting to Light
- A `decorators` entry that wraps every story in `<ThemeProvider theme={...}><CssBaseline />{story()}</ThemeProvider>`

## Files

### Deleted
- `src/stories/Button.tsx` — custom non-MUI button, replaced
- `src/stories/button.css` — styles for deleted button

### Modified
- `.storybook/preview.ts` — theme provider decorator + globalTypes toolbar

### Created
- `src/stories/Button.stories.tsx`
- `src/stories/Accordion.stories.tsx`
- `src/stories/TextField.stories.tsx`
- `src/stories/Slider.stories.tsx`
- `src/stories/Switch.stories.tsx`

All stories use `Meta` and `StoryObj` from `@storybook/react-vite`, tagged `autodocs`, and grouped under the `MUI/` title prefix.

## Story Variants

### Button (`MUI/Button`)
Import `Button` from `@mui/material`. Args: `variant`, `size`, `color`, `disabled`, `children`.
- **Contained** — variant: contained, color: primary
- **Outlined** — variant: outlined
- **Text** — variant: text
- **Sizes** — small / medium / large via argTypes
- **Disabled** — disabled: true
- **Colors** — primary / secondary / error / warning / success

### Accordion (`MUI/Accordion`)
Import `Accordion`, `AccordionSummary`, `AccordionDetails`, `Typography` from `@mui/material`. Import `ExpandMoreIcon` from `@mui/icons-material`.
- **Default** — single panel, collapsed by default
- **MultipleExpanded** — three panels, all expanded via `defaultExpanded`
- **WithDisabledPanel** — three panels, third has `disabled` prop

### TextField (`MUI/TextField`)
Import `TextField` from `@mui/material`. Args: `variant`, `label`, `helperText`, `error`, `disabled`, `multiline`.
- **Outlined** — variant: outlined (default)
- **Filled** — variant: filled
- **Standard** — variant: standard
- **WithError** — error: true, helperText shown
- **Disabled** — disabled: true
- **Multiline** — multiline: true, rows: 4

### Slider (`MUI/Slider`)
Import `Slider` from `@mui/material`. Use `useState` for controlled value in render functions.
- **Default** — basic slider, defaultValue: 30
- **WithMarks** — marks: true, step: 10, min: 0, max: 100
- **Range** — value: [20, 60] (array), range slider
- **Disabled** — disabled: true

### Switch (`MUI/Switch`)
Import `Switch`, `FormControlLabel` from `@mui/material`.
- **Default** — unchecked
- **Checked** — defaultChecked
- **Colors** — primary / secondary / default colors shown
- **Disabled** — disabled: true
- **WithLabel** — wrapped in `FormControlLabel` with label text

## Conventions

- All story files are `.tsx`
- No wrapper component files — import MUI components directly in stories
- Existing Header, Page stories are untouched
- `preview.ts` remains `.ts` (no JSX needed; decorator uses `React.createElement` or convert to `.tsx`)
  - **Decision:** Convert `preview.ts` → `preview.tsx` to allow JSX in the decorator
