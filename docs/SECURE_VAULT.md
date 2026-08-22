# VERIX — Secure Credential Vault

## Browser MVP
The web vault uses Web Crypto AES-GCM with a PBKDF2-derived key and IndexedDB. The passphrase is not persisted. This is a browser security layer, not a substitute for native secure hardware.

## Android production target
The Android build should use Android Keystore for non-exportable device keys and require user authentication for sensitive key use. Android documents that Keystore key material can remain non-exportable and can be hardware-backed.

## Never do this
- Never store wallet private keys in localStorage.
- Never hard-code cryptographic secrets in the APK.
- Never claim ZK verification unless a real proof system verifies it.
- Never put unnecessary personal data on-chain.

## Next native work
1. Generate Android project with Capacitor.
2. Add native Keystore bridge.
3. Add biometric gate.
4. Bind credential-signing keys to the device.
5. Add Play Integrity verification for high-risk API actions.
6. Add recovery design and threat-model review.
