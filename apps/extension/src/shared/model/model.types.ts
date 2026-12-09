// import types
import type { COMMAND_CENTER_KEYS, SIDEBAR_GLYPH_SIZES, SIDEBAR_STYLES } from "./model.consts.ts";

/**
 * A `#rrggbb` or `#rrggbbaa` string produced by `toHex`. The brand makes sure
 * only validated colors reach the deriver and the settings writes.
 */
export type Hex = string & { readonly __brand: "Hex" };

export type CommandCenterKey = (typeof COMMAND_CENTER_KEYS)[number];
export type CommandCenterColors = Record<CommandCenterKey, Hex>;
export type ColorOverrides = Partial<Omit<CommandCenterColors, "background">>;
export type SidebarStyle = (typeof SIDEBAR_STYLES)[number];
export type SidebarGlyphSize = (typeof SIDEBAR_GLYPH_SIZES)[number];
