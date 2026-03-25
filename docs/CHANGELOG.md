# Johnson Andrews Website — Changelog

---

## v1.0.0 — Initial Build (2026-03-24)

### Overview
Premium single-page personal brand website for Johnson Andrews, a top-tier Canadian mortgage agent at 8Twelve Mortgage. Positions Johnson as a trusted mortgage partner for financial advisors and accountants (B2B referral), while also speaking to direct consumers.

### Tech Stack
- **Framework:** Next.js 14 (App Router, `output: 'export'` for static hosting)
- **Styling:** Tailwind CSS v3 with custom theme
- **Animations:** Framer Motion v11 (scroll-triggered reveals, count-up counters)
- **Icons:** Lucide React
- **Fonts:** Google Fonts — Inter (body) + Playfair Display (headings)
- **Booking CTA:** Calendly (placeholder URL — needs real link)
- **Contact Form:** Formspree (placeholder ID — needs real form)
- **Package Manager:** pnpm

### Brand & Visual Direction
| Token | Hex | Usage |
|-------|-----|-------|
| `navy` | `#0B1D3A` | Primary dark — nav, footer, dark sections |
| `gold` | `#B8923F` | Accent — CTAs, highlights, award badges |
| `slate` | `#3D4F5F` | Secondary text, muted elements |
| `cream` | `#F9F7F3` | Light background alternative to white |
| `charcoal` | `#1A1A2E` | Dark section backgrounds |

### Sections Built
1. **Navbar** — Fixed top, transparent→solid on scroll, scroll spy active links, mobile hamburger overlay, "Book a Consultation" CTA
2. **Hero** — Full viewport, two-column (content + headshot), eyebrow targeting advisors/accountants, trust badges (MBA, CMBA Nominee, 8+ Years)
3. **TrustBar** — 4 animated counter stats ($1B+ Funded, 750+ Mortgages, 8+ Years, 6 Award Nominations)
4. **About** — Two-column with headshot, OHL hockey backstory → MBA → $1B funded, credential pills
5. **Services** — 6-card grid: Residential, Commercial, Private Lending, Refinancing, Pre-Approvals, Advisor Partnerships
6. **Results** — Dark charcoal section, large animated stat counters, 5 award cards (2020–2024)
7. **Process** — 4-step horizontal timeline (vertical on mobile): Discovery → Strategy → Application → Funding
8. **Testimonials** — 3 placeholder testimonial cards (quote + name + role)
9. **Insights** — 3 placeholder article cards (thought leadership for advisors)
10. **CTA Band** — Gold gradient, "Ready to Elevate Your Clients' Mortgage Experience?"
11. **Contact** — Form (Formspree) + contact info + Calendly placeholder
12. **Footer** — 3-column (brand, quick links, contact), brokerage disclaimer

### Project Structure
```
johnson/
├── next.config.mjs
├── tailwind.config.ts
├── package.json
├── tsconfig.json
├── public/images/
│   └── johnson-headshot.jpg
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout: fonts, metadata
│   │   ├── page.tsx            # Dynamic import of PageContent
│   │   ├── not-found.tsx       # Custom 404
│   │   └── globals.css         # Tailwind directives + base styles
│   ├── components/
│   │   ├── PageContent.tsx     # Client-side page assembly
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── TrustBar.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Results.tsx
│   │   │   ├── Process.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── Insights.tsx
│   │   │   ├── CTA.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── AnimateOnScroll.tsx
│   │       ├── CountUp.tsx
│   │       ├── ServiceCard.tsx
│   │       └── TestimonialCard.tsx
│   ├── lib/
│   │   ├── constants.ts        # All copy, stats, services, awards data
│   │   └── utils.ts            # cn() helper
│   ├── hooks/
│   │   └── useScrollSpy.ts
│   └── pages/
│       └── _error.tsx          # Custom error page (avoids framer-motion SSR issue)
└── docs/
    └── CHANGELOG.md
```

### Contact Details Configured
- **Phone:** (647) 268-9589
- **Email:** johnson@8twelve.mortgage
- **LinkedIn:** https://www.linkedin.com/in/johnson-andrews/
- **Headshot:** `public/images/johnson-headshot.jpg`

### Still Needs
- [ ] Real Calendly URL (update `SITE.calendlyUrl` in `constants.ts`)
- [ ] Real Formspree form ID (update `SITE.formspreeId` in `constants.ts`)
- [ ] Real testimonials to replace placeholders
- [ ] Real article content/links for Insights section
- [ ] OG image for social sharing (`public/images/og-image.jpg`)
- [ ] Brokerage licence number verification (currently `#12592` placeholder)
- [ ] Domain/hosting setup

### Technical Notes
- `page.tsx` uses `next/dynamic` with `ssr: false` to avoid framer-motion `useRef` errors during static export of pages router error pages
- Framer Motion pinned to v11 (v12 requires React 19, Next.js 14 ships React 18)
- `output: 'export'` generates fully static site in `out/` directory
- Images set to `unoptimized: true` for static hosting compatibility
