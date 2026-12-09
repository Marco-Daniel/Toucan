// import utils
import { opaque, parseColor, toHex } from "../../shared/color/color.util.ts";
import { glyphSvg } from "../glyphs/glyphs.util.ts";

// import types
import type { Glyph } from "@toucan/brand/glyphs.types.ts";
import type {
  CommandCenterColors,
  Hex,
  SidebarGlyphSize,
  SidebarStyle,
} from "../../shared/model/model.types.ts";

/** Fill alpha of the `muted` style (toucan-v1/0013). */
export const MUTED_ALPHA = 0.25;
/** Height of the glyph in the sidebar block per `toucan.sidebarBlock.glyphSize`, in px. */
const GLYPH_PX: Record<SidebarGlyphSize, number> = { small: 32, medium: 48, large: 64 };

export interface SidebarBlockContent {
  name: string;
  glyph: Glyph;
  colors: CommandCenterColors;
  style: SidebarStyle;
  glyphSize: SidebarGlyphSize;
}

/**
 * The block's whole page (toucan-v1/0006, toucan-v1/0013): no scripts and a CSP that only allows
 * inline styles, painted in the repo color with the glyph in the middle, at the
 * set size, and the repo name underneath. `full` is the solid color with the derived
 * foreground; `muted` is a faint fill over the theme with the glyph in the
 * repo color and the name in the theme's text color.
 */
export function sidebarBlockHtml({
  name,
  glyph,
  colors,
  style,
  glyphSize,
}: SidebarBlockContent): string {
  const muted = style === "muted";
  const fill = muted
    ? withAlpha({ hex: colors.background, alpha: MUTED_ALPHA })
    : colors.background;
  const ink = muted ? colors.background : opaqueHex(colors.foreground);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';">
<style>
html, body { margin: 0; height: 100%; }
body {
  background: ${fill};
  color: ${ink};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-family: var(--vscode-font-family);
  font-size: 15px;
  font-weight: 600;
  overflow: hidden;
}
svg { max-width: 60%; height: auto; }
.name {
  /* Muted: the repo color on a tint of itself is too faint for text, so the name uses the theme's text color. */
  color: ${muted ? "var(--vscode-foreground)" : ink};
  max-width: 90%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
</head>
<body>
${glyphSvg({ glyph, color: ink, height: GLYPH_PX[glyphSize] })}
<div class="name">${escapeHtml(name)}</div>
</body>
</html>`;
}

interface WithAlphaArgs {
  hex: Hex;
  alpha: number;
}

function withAlpha({ hex, alpha }: WithAlphaArgs): Hex {
  const color = parseColor(hex);
  return color ? toHex({ ...color, alpha }) : hex;
}

function opaqueHex(hex: Hex): Hex {
  const color = parseColor(hex);
  return color ? toHex(opaque(color)) : hex;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
