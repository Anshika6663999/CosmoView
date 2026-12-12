# Cosmoview — Architecture & Design

## Product architecture

Cosmoview is a single-page, mobile-friendly spiritual guidance and healing consultancy website. The initialized platform stack is React + Vite + TypeScript, with the existing Express/tRPC starter available. The user asked for a consultation request form; enable the managed server for one small, validated HTTP endpoint that notifies the project owner through the platform owner-notification API. Do not store inquiry payloads in a database, send customer email, or claim an alert means the owner has read it. Keep the rest of the site static and do not add login, payment, or database dependencies.

The homepage is organized as a flowing editorial journey: header and hero; a compact trust/approach statement; four clear service families; a deeper note on healing/meditation; a short “how it works” sequence; and a contact form. The form asks only for name, one chosen contact method, service, optional focus/format, and a short non-sensitive message. It submits to a same-origin endpoint and confirms receipt only after the platform accepts an owner notification. Ensure the route manifest exposes `/` before the first dev start.

## Design direction: Cosmic Botanica

The approved direction is a lush nocturnal garden of forest green, muted lilac, and moonlit cream, with delicate botanical and lunar ornament. The feeling is restorative and nurturing, with divination and healing presented as complementary forms of reflective guidance.

- **Design movement:** Contemporary botanical editorial with moonlit folklore details.
- **Core principles:** Quietly reassuring; clear and grounded; personal without being intrusive; ornamental accents never compete with useful information.
- **Color philosophy:** Deep evergreen anchors trust and calm; warm ivory gives content room to breathe; a restrained muted lilac suggests intuition; soft brass is an occasional glint, not a dominant metallic effect.
- **Layout paradigm:** An open, asymmetric editorial scroll with generous side margins, offset image/text pairings, fine dividers, and a small number of deliberate full-width color fields rather than stacked centered cards.
- **Signature elements:** Fine crescent-and-star details; botanical linework; subtle circular orbit/reading markers.
- **Interaction philosophy:** Calm, direct and respectful. Clear anchor links, lightweight disclosure for booking details, visible focus states and concise form feedback. No urgency tricks, fabricated testimonials or guarantees.
- **Animation:** Optional slow fade/translate for sections when they enter view; respect `prefers-reduced-motion`; no continuous motion or blocking transitions.
- **Typography system:** Cormorant Garamond for large expressive editorial headings; DM Sans for clear body copy, labels and controls. Load fonts from a resilient external font stylesheet with system fallbacks.
- **Brand essence:** Reflective spiritual support for people seeking clarity and a calmer next step; personal, nurturing, grounded.
- **Brand voice:** Gentle, warm and empowering; speak of possibilities and reflection rather than certainty. Example: “A little space to listen inward.” “Find a reading that meets you where you are.”
- **Wordmark & logo:** A compact custom crescent nested in a four-point star above/alongside a spaced COSMOVIEW wordmark, drawn as a simple accessible inline mark rather than relying on a generated text image.
- **Signature brand color:** Deep evergreen `#28483F`.

## Runtime and validation

Keep browser routes relative. Set `public/manus-routes.json` to list the home route before starting the standard development command. Validate with TypeScript diagnostics, `pnpm check`, a production build, and direct HTTP checks of the homepage, route manifest and form endpoint. Keep generated visuals at their returned stable Managed Storage paths; use each only in its intended homepage section.