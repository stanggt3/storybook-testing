# AccessibleButton Design Spec

**Date:** 2026-05-08  
**Status:** Approved

## Summary

A thin wrapper around MUI's `Button` component that enforces accessibility at the TypeScript type level by requiring at least one of `aria-label` or `aria-labelledby` on every usage.

## Goals

- Make it impossible to use the button without an accessible label at compile time
- Pass all other MUI Button props through unchanged
- Serve as the standard button for all usages in the app
- Include a Storybook story so the component is documented and testable in isolation

## Non-Goals

- No runtime validation or warnings
- No behavioral changes beyond the type constraint
- No new visual variants beyond what MUI Button provides

## Component: `AccessibleButton`

**File:** `src/stories/AccessibleButton.tsx`

### Props Type

```ts
type A11yProps =
  | { 'aria-label': string; 'aria-labelledby'?: string }
  | { 'aria-label'?: string; 'aria-labelledby': string }

type AccessibleButtonProps = Omit<ButtonProps, 'aria-label' | 'aria-labelledby'> & A11yProps
```

The union ensures TypeScript requires at least one of the two props. Supplying both is also valid.

### Implementation

The component spreads all props onto MUI `Button` with no added logic — it is purely a type-level constraint.

```tsx
function AccessibleButton(props: AccessibleButtonProps) {
  return <Button {...props} />
}
```

## Story: `AccessibleButton.stories.tsx`

**File:** `src/stories/AccessibleButton.stories.tsx`

- Mirrors `Button.stories.tsx` structure
- Adds `aria-label` to default `args` so all stories satisfy the type requirement
- Exposes `aria-label` and `aria-labelledby` as Storybook controls
- Includes the same story variants: Contained, Outlined, Text, Small, Large, Disabled, Secondary, ErrorColor

## File Locations

| File | Purpose |
|------|---------|
| `src/stories/AccessibleButton.tsx` | Component definition |
| `src/stories/AccessibleButton.stories.tsx` | Storybook stories |
