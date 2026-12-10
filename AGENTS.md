<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Product imagery comes only from the owner's photos (src/assets/*.jpg, stored as real files in the repo); never AI-generate or redraw the bottle, box or sheets. Why: product authenticity is non-negotiable.
- The 3D story reads scroll from the mutable `story` object in src/lib/scroll-state.ts inside useFrame; never React state per frame. Why: performance.
- One Lenis instance (useSmoothScroll) driven by gsap.ticker with ScrollTrigger.update. Why: avoid competing RAF loops.
- Spray particles must originate from `sceneRefs.nozzle` world transform. Why: spray must stay attached to the real nozzle.
- Optional store settings (duo price, free-shipping threshold) live in STORE_CONFIG and stay null until the owner gives a value. Why: no invented promises.
- Cart rules live in src/lib/cart-logic.ts with tests in src/test/cart.test.ts.
