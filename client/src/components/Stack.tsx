import type { CSSProperties } from "react";
import { Stack as MuiStack, type StackProps as MuiStackProps } from "@mui/material";

/**
 * Wrapper around MUI's Stack that restores the old `alignItems` /
 * `justifyContent` / `flexWrap` shorthand props (removed from Stack's own
 * props in this MUI version) by folding them into `sx`.
 */
type StackProps = MuiStackProps & {
  alignItems?: CSSProperties["alignItems"];
  justifyContent?: CSSProperties["justifyContent"];
  flexWrap?: CSSProperties["flexWrap"];
  gap?: CSSProperties["gap"];
  textAlign?: CSSProperties["textAlign"];
};

export function Stack({
  alignItems,
  justifyContent,
  flexWrap,
  gap,
  textAlign,
  sx,
  ...rest
}: StackProps) {
  return (
    <MuiStack
      sx={{
        ...(alignItems ? { alignItems } : null),
        ...(justifyContent ? { justifyContent } : null),
        ...(flexWrap ? { flexWrap } : null),
        ...(gap !== undefined ? { gap } : null),
        ...(textAlign ? { textAlign } : null),
        ...(sx as object),
      }}
      {...rest}
    />
  );
}
