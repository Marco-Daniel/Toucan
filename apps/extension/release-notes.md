Toucan 1.2.0 lets you choose how large the glyph in the sidebar block is, and makes it a little smaller by default.

## What's new

- **Glyph size for the sidebar block.** The new setting `toucan.sidebarBlock.glyphSize` sets the glyph's height: `small` (32 px), `medium` (48 px) or `large` (64 px). The default is `medium`, a little smaller than the fixed 64 px of earlier versions; choose `large` for the old look. A change applies at once, without a reload. ([#83](https://github.com/Marco-Daniel/Toucan/pull/83))
- **The deprecated visibility settings are gone.** `toucan.sidebarBlock.visibility` and a repository's `sidebarBlock` field have been ignored since 1.1.0 and are now removed. A leftover value still does nothing: VS Code marks it as unknown, and Toucan's output channel logs a repository's `sidebarBlock` as an unknown key, so you know it can go. ([#68](https://github.com/Marco-Daniel/Toucan/pull/68))

### Behind the scenes

For contributors; the extension works the same.

- **Dependencies** are pinned to exact versions ([#74](https://github.com/Marco-Daniel/Toucan/pull/74)) and updated ([#40](https://github.com/Marco-Daniel/Toucan/pull/40), [#42](https://github.com/Marco-Daniel/Toucan/pull/42), [#46](https://github.com/Marco-Daniel/Toucan/pull/46), [#49](https://github.com/Marco-Daniel/Toucan/pull/49), [#51](https://github.com/Marco-Daniel/Toucan/pull/51), [#53](https://github.com/Marco-Daniel/Toucan/pull/53), [#55](https://github.com/Marco-Daniel/Toucan/pull/55), [#75](https://github.com/Marco-Daniel/Toucan/pull/75), [#76](https://github.com/Marco-Daniel/Toucan/pull/76), [#77](https://github.com/Marco-Daniel/Toucan/pull/77), [#80](https://github.com/Marco-Daniel/Toucan/pull/80), [#81](https://github.com/Marco-Daniel/Toucan/pull/81)), including fixes for published advisories in development tools ([#45](https://github.com/Marco-Daniel/Toucan/pull/45), [#48](https://github.com/Marco-Daniel/Toucan/pull/48), [#50](https://github.com/Marco-Daniel/Toucan/pull/50), [#82](https://github.com/Marco-Daniel/Toucan/pull/82)).
- **Tests and lint:** more tests closing mutation-testing gaps ([#69](https://github.com/Marco-Daniel/Toucan/pull/69), [#70](https://github.com/Marco-Daniel/Toucan/pull/70)), fewer lint suppressions, each with a stated reason ([#66](https://github.com/Marco-Daniel/Toucan/pull/66), [#72](https://github.com/Marco-Daniel/Toucan/pull/72)), and the Set Glyph picker takes its separator from VS Code itself ([#56](https://github.com/Marco-Daniel/Toucan/pull/56)).
- **Repository:** housekeeping lifted three decisions into ADRs and closed the v1 plans ([#64](https://github.com/Marco-Daniel/Toucan/pull/64)), the docs-sync skill was retired ([#65](https://github.com/Marco-Daniel/Toucan/pull/65)), and the site's changelog shows 1.1.0 ([#39](https://github.com/Marco-Daniel/Toucan/pull/39)).

The version bump is [#84](https://github.com/Marco-Daniel/Toucan/pull/84).

## Install

From the Marketplace: in VS Code, open the Extensions view and search for **Toucan**, or run `code --install-extension marco-daniel.toucan`.

Or download `toucan-1.2.0.vsix` below, then either:

- in VS Code: Extensions view → `…` → **Install from VSIX…**, or
- from a terminal: `code --install-extension toucan-1.2.0.vsix`

Installing over 1.1.0 keeps your settings.

SHA-256: `{{sha256}}`

To check the download was built by this repository's release workflow:

```sh
gh attestation verify toucan-1.2.0.vsix --repo Marco-Daniel/Toucan
```

## Good to know

- Toucan is a VS Code extension; Cursor, VSCodium and Windsurf aren't supported (see ADR-0016 in the repository), though their users may install the VSIX above where their VS Code base is recent enough.
- [v1.1.0](https://github.com/Marco-Daniel/Toucan/releases/tag/v1.1.0) and earlier are still available.

The full review history of each change is in its PR.

🤖 MarcoGPT
