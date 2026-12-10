# AOD/VOD experience

- Localized discovery rails, explicit keyboard-accessible navigation, reduced-motion handling, and responsive progress cards.
- Continue watching uses the existing authenticated playback history endpoint, scoped to the current tenant and center. A missing history service is shown separately from an empty result. Links open the content details; exact resume remains the existing player responsibility.
- Browse and library navigation use validated language preferences; category search and media filters remain mutually exclusive under the existing API contract.
- Artwork is a media-type placeholder, not a real poster. Dedicated-domain authorization across all routes, advanced filters, actual artwork and visual/live gateway tests remain separate work.

Validation: pnpm typecheck; pnpm build; exercise anonymous entry, signed-in home, empty/unavailable history, RTL/LTR rails, category pagination and personal library with a test tenant. Verify no cross-tenant history is returned.
