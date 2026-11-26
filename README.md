
# Zcash Starter Kit

**Learn. Explore. Understand Privacy.**

Zcash Starter Kit is a beginner-friendly educational web application that helps people understand Zcash, explore shielded transaction concepts, inspect Zcash addresses, and create ZIP-321 payment requests.

🌐 **Live Website:** https://zcash-starter-kit.vercel.app/

📦 **GitHub Repository:** https://github.com/Abhishek-jadon/zcash-starter-kit

## Overview

Zcash offers users a choice between transparent and shielded transactions. Understanding addresses, privacy features, and payment flows can be challenging for newcomers.

Zcash Starter Kit brings introductory lessons and practical browser-based tools together in one simple interface.

## Features

### 1. Learning Center

Three beginner-friendly lessons:

- **What is Zcash?** — Introduction to ZEC, blockchain technology, and financial privacy.
- **Shielded Transactions** — Understand transparent and shielded transaction flows and zero-knowledge proofs.
- **Zcash Wallets** — Learn about wallet addresses, Unified Addresses, and wallet safety.

### 2. Address Inspector

Inspect a Zcash address directly in the browser.

- Validate Zcash addresses.
- Identify address types, including P2PKH, P2SH, Sapling, Unified, and TEX.
- Display a normalized address.
- Inspect available receiver types in Unified Addresses.

Address validation and parsing use the `@elemental-zcash/zaddr_wasm_parser` package.

### 3. Privacy Simulator

Explore four transaction combinations:

- Transparent → Transparent
- Transparent → Shielded
- Shielded → Transparent
- Shielded → Shielded

Each option provides an educational explanation of the privacy visibility associated with that transaction flow.

### 4. ZEC Calculator

Estimate the INR value of a ZEC amount.

- Enter a ZEC amount.
- Enter an INR-per-ZEC exchange rate.
- Calculate the estimated INR value.

The exchange rate is entered manually. This tool does not fetch live market prices.

### 5. ZIP-321 Payment Request Builder

Create Zcash payment request URIs with QR codes.

Supported inputs include:

- Receiving address
- Optional ZEC amount
- Optional memo
- Optional label
- Optional message

The builder validates the address and amount, applies memo compatibility checks, and generates a ZIP-321 payment URI with a QR code.

The generated request is for use with a compatible wallet. This application does not send transactions or connect to a wallet.

## Technology Stack

- HTML5
- CSS3
- JavaScript (ES Modules)
- Vite
- `@elemental-zcash/zaddr_wasm_parser`
- `qrcode`

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Abhishek-jadon/zcash-starter-kit.git
```

Navigate into the project:

```bash
cd zcash-starter-kit
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

### Production Build

Build the project:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
zcash-starter-kit/
├── index.html
├── style.css
├── script.js
├── vite.config.js
├── package.json
├── package-lock.json
├── README.md
├── LICENSE
└── .gitignore
```

## Safety and Limitations

- This is an independent educational project, not an official Zcash wallet.
- It does not hold funds, manage private keys, or broadcast transactions.
- Never enter or share a seed phrase or private key.
- The ZEC calculator uses a manually supplied exchange rate.
- The Privacy Simulator is an educational explanation, not a live blockchain transaction simulator.
- Always verify payment details in your own trusted wallet before making a payment.

## License

This project is open source under the MIT License. See [LICENSE](LICENSE) for details.

---

Built independently for learning and exploration in the Zcash ecosystem.
