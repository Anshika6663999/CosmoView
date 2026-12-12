# Cosmoview Website Requirements

## Purpose
Create a public-facing website for Cosmoview Healing & Future Consultancy that introduces its services and lets individuals request a consultation.

## User-requested services

1. Tarot readings.
2. Numerology reports.
3. Daily and monthly reports, and specific reports on marriage, children, love, career, or another aspect of life.
4. Live readings and consultations by telephone.
5. Healing and meditation sessions, remedies, and predictions.

Present these as clear, approachable service families. Do not invent credentials, customer testimonials, delivery times, or guaranteed outcomes. Display contact details only when the user provides them.

## Pricing & packages

- Include proposed introductory prices for tarot sessions and numerology reports, clearly marked as indicative until Anshika confirms the final scope and booking details.
- Distinguish timed live readings from written numerology reports and short daily, monthly, or focused-area outlooks; do not imply delivery times or file formats that have not been confirmed.
- Display INR as the reference currency and welcome international inquiries. Visitors outside India may request a local-currency quote; do not invent exchange rates, payment methods, or confirmed availability.
- Do not fabricate star ratings, testimonials, or a “best rated” claim. Only show genuine, consented client feedback and ratings with their source context.

## Consultation flow

- A visitor can provide their name, a contact detail, the service they are interested in, an optional life-area focus and preferred session format, and a short note.
- Validate inputs in the browser and on the server. Keep the form responsive, accessible, and usable on mobile.
- Route valid requests to the project owner using the platform's owner-notification service. This is not a customer email channel and must not be described as one. Do not store the inquiry in a database. Confirm submission only when the platform accepts the notification, and explain that it is an inquiry rather than a booked appointment.
- Avoid prompting visitors to share sensitive health, financial, or other private information.

## Communication and trust

The named guide is Anshika Bhadauriya. The user confirmed her full WhatsApp number as +91 6306601890. Provide a direct WhatsApp booking-inquiry link using `https://wa.me/916306601890` with a prefilled, editable message; explain that visitors must tap Send and that a session is confirmed only after Anshika replies.

Include an accessible FAQ section covering what tarot readings and numerology reports are, whether readings guarantee outcomes, what to ask or provide for a report, and how to request guidance. Answers must not invent the practitioner’s exact numerology method, required personal data, or appointment terms.

- Use the approved Cosmic Botanica visual direction: forest green, muted lilac, moonlit cream, and restrained brass with botanical/lunar details.
- Use supportive, non-deterministic language. Present readings as reflective spiritual guidance, not guaranteed predictions.
- State clearly that services are not a substitute for licensed medical, mental-health, legal, or financial advice, and that personal decisions remain with the visitor.
- Provide accessible contrast, keyboard focus, semantic labels, and reduced-motion support.

## Platform constraints

- Build in the initialized React/Vite/TypeScript Webdev project.
- A small managed backend may be used only to deliver consultation requests through the owner-notification service. No database, login, customer email, payments, or persistent recordkeeping is requested.
- Do not publish the site unless the user asks.
