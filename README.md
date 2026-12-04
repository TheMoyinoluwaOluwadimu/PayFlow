# Payflow

**Get paid faster, save automatically all your pay.**

Payflow gives small businesses powerful tools to automate invoicing, simplify payments and keep
cash flowing without stress.

## What Payflow offers

- **Invoicing and payments**: send invoices and let customers pay by card or bank account
- **Free transfers**: schedule recurring payments with no hidden fees
- **Multiple accounts**: run several accounts under one roof and keep funds organized
- **Instant withdrawals**: move your money to your bank whenever you need it
- **Cash flow insights**: track payments and income with simple, real-time dashboards
- **Reserve Account**: move idle funds into an account that generates yield
- **Enterprise-level security**: MFA, bank-level encryption and role-based permissions

## Plans

| Plan | Price | For |
| --- | --- | --- |
| Free | $0 / month | Sending and receiving payments, basic invoicing, one connected bank account |
| Starter | $20 / month | Multi-account management, automated recurring payments, instant withdrawals, priority support |
| Enterprise | Custom | Dedicated account manager, advanced reporting and analytics, unlimited team members, API access |

Every plan can be tried free for 30 days.

## About this repository

This repo is the Payflow marketing website: a responsive, animated single page built with
React, TypeScript and Vite.

```bash
npm install
npm run dev        # start the dev server
npm run build      # production build into /dist
npm run preview    # serve the production build locally
```

Requires Node 20.19+ (or 22.12+). The build uses relative paths, so `/dist` can be hosted from
any folder or sub-path.

Code lives in `src/` (`App.tsx` for the page, `PaymentDemo.tsx` for the hero demo, `CashFlow.tsx`
for the chart) and all styling is in `src/index.css`. Images are in `public/assets/`.

Two illustrations are lower-resolution placeholders and can be replaced with the original exports
using the same file names: `public/assets/step2.png` and `public/assets/step3.png`.
