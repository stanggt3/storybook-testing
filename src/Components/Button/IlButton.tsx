import Button, { type ButtonProps } from "@mui/material/Button";

type A11yProps =
  | { "aria-label": string; "aria-labelledby"?: string }
  | { "aria-label"?: string; "aria-labelledby": string };

export type AccessibleButtonProps = Omit<
  ButtonProps,
  "aria-label" | "aria-labelledby"
> &
  A11yProps;

export function IlButton(props: AccessibleButtonProps) {
  return <Button {...props} />;
}
