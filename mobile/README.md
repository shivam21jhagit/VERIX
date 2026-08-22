# VERIX Android / Play Store shell

The React web app is intentionally mobile-first and can be packaged for Android with Capacitor.

```bash
cd frontend
npm install
npm run build

cd ../mobile
npm install
npx cap add android
npx cap sync android
npx cap open android
```

Before Play Store release, replace local/demo configuration with production API URLs, implement secure wallet/key recovery, privacy policy + data deletion/export, crash analytics, notification consent, backend HTTPS, production database, audited smart contracts and real credential signing infrastructure.
