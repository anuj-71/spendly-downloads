# Spendly privacy notice

Spendly keeps your spending history, notes, payment statuses, manually selected payment methods, budgets, and group expense records in app storage on your device. The ledger uses an encrypted database with a key protected by Android Keystore. Spendly does not require an account or run a Spendly server.

## UPI and camera

Spendly uses the camera with your permission to read a UPI QR code. You can enter a UPI ID instead. When you choose a UPI app, Android sends the payee name and UPI ID, amount, a payment reference, and up to 50 characters of your note to that app. The UPI app and its provider handle the payment under their own terms. Spendly records the status and reference returned to it when the UPI app supplies them. Enter your UPI PIN only in your UPI app.

## Exports and deletion

Use Settings to export a readable CSV of transactions to a location you choose. The destination, including a cloud provider if you choose one, controls the exported copy. Keep exports private if they contain information you want to protect.

Use **Delete spending records** to remove transactions, groups, and splits from Spendly. Copies you exported and records kept by your UPI app are managed separately. Android backup and device transfer are disabled for Spendly's ledger and private preferences.

## Device services

Spendly uses Android libraries for its interface and QR recognition. Google Play services may fetch interface fonts. The QR library processes scanned images on the device; its SDK can send diagnostics under Google's terms. [ML Kit data disclosure](https://developers.google.com/ml-kit/terms).

Spendly checks its public GitHub release version when you open the app and when you check manually in Settings. The request excludes spending records and profile data. GitHub receives the network information needed to answer the request and serve any APK you download. [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
