# Siwaak Pay

Offline-first Android banking simulator for training and educational demonstrations.

## Safety
This is a demo simulator only. It does not connect to real banks, payment networks, telecom providers or billers. All balances and transactions are fictional and stored locally on the device. Demo receipts must never be used as proof of payment.

## Included in this starter
- Expo + React Native + TypeScript foundation
- Expo Router navigation
- Local SQLite database
- Five fictional sample accounts
- Demo login and registration
- Dashboard with balance visibility toggle
- Local simulated transfer between sample accounts
- Transaction history

## Sample login
- Account: `2000000001`
- PIN: `1234`

Other sample accounts:
- `2000000002` / PIN `1234`
- `2000000003` / PIN `1234`
- `2000000004` / PIN `1234`
- `2000000005` / PIN `1234`

These credentials are deliberately public demo credentials. Do not reuse real passwords or PINs.

## Run locally
Install Node.js, then in this folder run:

```bash
npm install
npx expo start
```

Install Expo Go on an Android phone and scan the QR code. Both the development computer and phone should be on the same Wi-Fi network.

## Build an APK
1. Install the EAS CLI: `npm install -g eas-cli`
2. Sign in: `eas login`
3. Configure: `eas build:configure`
4. Build an installable APK using the included `eas.json`:
   `eas build -p android --profile preview`

An APK build requires an internet connection and an Expo account. The installed app itself works offline.

## GitHub website upload
Upload the contents of this folder to the root of your `siwaak-pay` repository. Do not upload `node_modules`.

## Current scope
This is the first working foundation. Additional modules such as airtime, data, bills, savings, PDF statements, virtual demo cards and admin tools will be added in later development stages.
