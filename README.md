## Payment Gateway (Mock)

A **mock payment gateway** built with **Next.js (App Router)** + **TypeScript** + **Redux Toolkit** + **Tailwind CSS**.

- **No third-party payment SDKs** (no Stripe/Razorpay/PayPal).
- Payments go through a **mock API** at `POST /api/pay` that randomly returns `success`, `failed`, or `timeout`.
- Transaction history persists in `localStorage` under the key `pg_txn_history`.
- Light/Dark theme toggle is class-based (`.dark`) and persisted in `localStorage` as `pg_theme`.

## Getting Started

### Prerequisites

- Node.js 18+ (recommended 20+)
- npm

### Install dependencies

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Build for production

```bash
npm run build
npm run start
```

## Project structure

All app code lives under `src/`:

- `src/app/`: Next.js App Router pages + API routes
- `src/app/api/pay/route.ts`: mock payment endpoint
- `src/components/`: UI components (form, preview, status, history, theme toggle)
- `src/store/`: Redux Toolkit store + slices
- `src/utils/`: validation, formatting, localStorage persistence
- `src/hooks/`: card detection + payment submission/retry hook

## Assumptions

- **Mock API behavior**:
  - Random outcome:
    - `< 0.15` waits 8s then returns `timeout`
    - `< 0.40` returns `failed` with reason `"Insufficient funds"`
    - otherwise returns `success`
  - Client uses an `AbortController` to abort after **6000ms**, which is treated as a timeout on the UI.
- **Card validation**:
  - Amex (`34`/`37`) requires **15 digits**
  - All other cards require **16 digits**
  - CVV is **4 digits** for Amex, otherwise **3 digits**
- **Transaction history**:
  - Stored locally in the browser only (no database).
  - The most recent transaction is shown first.
- **Theme**:
  - Theme is controlled via the `.dark` class (Tailwind v4 `@custom-variant` is configured).

## What I’d improve with more time

- **Better card validation**:
  - Add Luhn checksum and stricter BIN ranges (especially for Mastercard 2-series).
- **Better UX + accessibility**:
  - Add a real modal dialog for transaction details (focus trap + escape handling).
  - Add `aria-invalid` on inputs and more keyboard shortcuts.
- **More resilient networking**:
  - Retry with exponential backoff for network errors only, not business failures.
  - Show clearer offline indicators.
- **Testing**:
  - Unit tests for `utils/*` and `hooks/usePayment`.
  - Component tests for form validation + retry states.
- **Security hardening (demo-level)**:
  - Never persist sensitive fields; ensure card fields are not logged and are cleared after submission.
  - Add server-side schema validation for the API request body.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
