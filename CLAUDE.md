# Redesign Studio

This project makes landing-page redesigns of prospects' websites for cold outreach (before/after images).

## Core rule: HTML/CSS first, then Figma
1. Design every variant as a complete HTML/CSS page first. All design decisions are made in code. Render it, review it, improve it.
2. Then import the finished HTML into Figma through the Figma MCP as editable layers, one variant per page.
3. Then finish it in Figma: fix import issues, clean up layer names and auto-layout, and check it matches the HTML render.
Never start a design by drawing directly in Figma. Drawing directly in Figma is only a fallback if no HTML-import tool exists, and even then the HTML is the blueprint.

## Rules
- Use the prospect's **real** copy, logo, brand colors and product images. Tighten or rewrite copy only where it is weak, and keep facts true. Never invent customers, logos, testimonials, metrics or awards. If a section needs proof the prospect doesn't have, use a clearly marked placeholder like `[Customer quote]`.
- Reference sites are **inspiration for patterns only** (layout structure, rhythm, type scale, color *strategy*). Never copy their copy, images, logos, illustrations or exact visual identity.
- Every variant must be a complete page: nav, hero, at least 4 content sections, final CTA and footer. Desktop width is 1440px.
- Each design agent writes only to its own folder (`prospects/<slug>/variants/vN/`) and its own Figma page. Agents never edit each other's output.
- Fonts: Google Fonts only (they import cleanly into Figma).
- Images: the prospect's own, downloaded into `prospects/<slug>/assets/`. If a section needs an image they don't have, use a neutral placeholder block labelled with what should go there.

## Figma tools available
Server: `claude.ai Figma` (official remote, https://mcp.figma.com/mcp), connected. Plan key for new files: `team::1689962005981269883` (the account's only plan).
- **Create a new file:** `mcp__claude_ai_Figma__create_new_file` (fileName, planKey, editorType `"design"`). Then call `mcp__claude_ai_Figma__create_session` with the new fileKey and reuse its sessionId on every later file-tool call.
- **Import HTML into Figma:** `mcp__claude_ai_Figma__html_to_figma`. It returns a single-use URL: POST the HTML document to it with `Content-Type: text/html`, and the response gives the file URL and node IDs. Without `nodeId`, the import lands on a **new page**. Use one fresh `promptId` UUID per /redesign run.
  - **External resources are NOT fetched.** Before importing, run `node scripts/inline.mjs prospects/<slug>/variants/vN/index.html prospects/<slug>/variants/vN/figma.html`, which turns every local image into a base64 data URI. Then POST `figma.html`. Google Fonts must be installed in Figma, or they get substituted, so check fonts after import. Max 50MB.
- **Write directly to the canvas:** `mcp__claude_ai_Figma__use_figma` (Plugin API JavaScript). Read the figma-use skill (`skill://figma/figma-use/SKILL.md` MCP resource) before the first call. Use `await figma.setCurrentPageAsync(page)` to switch pages. Inter styles are written "Semi Bold" / "Extra Bold".
- **Screenshot a node:** `mcp__claude_ai_Figma__get_screenshot` (fileKey + nodeId; download the returned URL with curl).
- Also useful: `mcp__claude_ai_Figma__upload_assets` (put PNGs such as `before.png` on a page as image frames), `mcp__claude_ai_Figma__get_metadata` (layer tree), `mcp__claude_ai_Figma__whoami`.

## House style kit
None. Designer agents use their own type, spacing and button choices for each direction.

## Workflow
Run `/redesign <prospect-url> --refs <url-or-library-name> ...`. See `.claude/skills/redesign/SKILL.md`.
