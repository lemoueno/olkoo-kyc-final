# Identity Verification — v2.0 (Upgraded)

A production-ready, accessible, responsible identity verification flow built with **React 18 + TypeScript + Vite**.

## What changed from v1

### TypeScript
- Full type safety across all components, props, and state
- Shared types in `src/types.ts` (`FormData`, `IDType`, `UploadSide`, `FormErrors`)
- Strict mode enabled in `tsconfig.json`

### Responsible UX
| Feature | v1 | v2 |
|---|---|---|
| Consent before starting | ✗ | ✅ Checkbox gate on Step 1 |
| Privacy notice | ✗ | ✅ Banner on Step 2 explaining data use |
| Age validation | ✗ | ✅ Must be ≥ 18; max date enforced on input |
| File type/size validation | ✗ | ✅ 10 MB cap, accepted formats listed |
| Final declaration | ✗ | ✅ Checkbox before submit on Step 5 |
| "What happens next" | ✗ | ✅ Shown on success screen |
| Address fields | 1 field | ✅ Street / City / Postal |
| Country list | 7 countries | ✅ 70+ countries |

### Accessibility (WCAG 2.1 AA)
- Every input has `<label htmlFor>`, `aria-invalid`, `aria-describedby`
- Error messages use `role="alert"` for screen reader announcement
- All custom interactive controls (checkboxes, ID selector, upload zones) have `role`, `aria-checked`/`aria-selected`, and `onKeyDown` (Space/Enter)
- ID type selector uses `role="radiogroup"` / `role="radio"`
- Progress bar: `role="progressbar"` with `aria-valuenow/min/max`
- Review table: `role="table"` / `role="row"` / `role="cell"` / `role="columnheader"`
- `aria-live="polite"` regions on Step 4 (capture) and Step 6 (processing → done)
- All icon-only elements have `aria-hidden="true"`
- `.sr-only` utility class for screen-reader-only text
- `:focus-visible` ring on every interactive element

### Design
- Font: **Playfair Display** (headings) + **Instrument Sans** (body)
- Refined neutral palette with blue accent; subtle radial background gradient
- Card entrance animation (`scaleIn`) and per-step `fadeUp`
- Camera viewfinder grid overlay on Step 4
- Upload zones are full dashed-border drop areas (not just a small button)
- Success screen includes animated ring + "What happens next" checklist

### Security (index.html)
- `<meta name="robots" content="noindex, nofollow">` — page not indexed
- `Referrer-Policy: no-referrer` meta tag
- `X-Content-Type-Options: nosniff` meta tag

## Project structure

```
src/
├── types.ts                  # Shared TS types
├── main.tsx                  # Entry point
├── App.tsx                   # Root — state, routing
├── styles/
│   └── global.css            # Design tokens, resets, keyframes
├── components/
│   ├── Icons.tsx             # All SVG icon components
│   ├── Button.tsx / .css     # Reusable button (primary + ghost variants)
│   ├── Card.tsx / .css       # Page wrapper + brand bar + footer
│   ├── CardHeader.tsx / .css # Back button + step badge
│   └── Stepper.tsx / .css    # Progress dots
└── pages/
    ├── Step.css              # Shared step layout, form, field styles
    ├── Step1.tsx / .css      # Welcome + consent
    ├── Step2.tsx / .css      # Personal info form
    ├── Step3.tsx / .css      # ID type selector + upload
    ├── Step4.tsx / .css      # Selfie / facial verification
    ├── Step5.tsx / .css      # Review & submit
    └── Step6.tsx / .css      # Processing / success
```

## Getting started

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build   # runs tsc then vite build
npm run preview
```
