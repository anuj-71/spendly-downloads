# JebNazar privacy notice

JebNazar keeps your spending history, notes, payment statuses, manually selected payment methods, budgets, and group expense records in app storage on your device. The ledger uses an encrypted database with a key protected by Android Keystore. JebNazar does not require an account or run a JebNazar server.

## UPI and camera

JebNazar uses the camera with your permission to read a UPI QR code. You can enter a UPI ID instead. When you choose a UPI app, Android sends the payee name and UPI ID, amount, a payment reference, and up to 50 characters of your note to that app. The UPI app and its provider handle the payment under their own terms. JebNazar records the status and reference returned to it when the UPI app supplies them. Enter your UPI PIN only in your UPI app.

## Exports and deletion

Use Settings to export a readable CSV of transactions to a location you choose. The destination, including a cloud provider if you choose one, controls the exported copy. Keep exports private if they contain information you want to protect.

Use **Delete spending records** to remove transactions, groups, and splits from JebNazar. Copies you exported and records kept by your UPI app are managed separately. Android backup and device transfer are disabled for JebNazar's ledger and private preferences.

## Device services

JebNazar uses Android libraries for its interface and QR recognition. Google Play services may fetch interface fonts. The QR library processes scanned images on the device; its SDK can send diagnostics under Google's terms. [ML Kit data disclosure](https://developers.google.com/ml-kit/terms).

JebNazar checks its public GitHub release version when you open the app and when you check manually in Settings. The request excludes spending records and profile data. GitHub receives the network information needed to answer the request and serve any APK you download. [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

If you choose **Share feedback** and tap Continue, JebNazar opens a GitHub issue URL containing the text you entered. GitHub receives that text when the page opens, even if you do not post the issue. You must review and post the issue yourself with a GitHub account. Posted issues are public and managed by GitHub. The app does not automatically send your ledger or payment details; do not enter private financial information in feedback.
