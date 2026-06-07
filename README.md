# Nijipe Express.js Example

**Express.js example app for accepting Bitcoin payments with Nijipe.**

This project demonstrates how to integrate Nijipe into an Express.js application. It covers:
- Creating invoices via API route
- Redirecting to Nijipe Hosted Checkout
- Securely verifying incoming webhooks

## Quick Start

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local` and add your API keys:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Webhooks

To test webhooks locally, use the Nijipe CLI:
```bash
nijipe listen --forward-to localhost:3000/api/nijipe/webhook
```

## License
MIT
