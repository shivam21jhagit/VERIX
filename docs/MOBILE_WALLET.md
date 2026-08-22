# VERIX — Mobile Wallet Architecture

VERIX is designed as a mobile-first wallet while keeping the browser wallet as a development surface.

## Device security boundary

- Private keys must remain device-side.
- The backend should receive signatures/proofs, never raw private keys.
- Production Android builds should use Android Keystore-backed key material or a vetted wallet/credential provider integration.
- Do not store secrets in localStorage.

## Android direction

The project includes a Capacitor shell in `mobile/`. For a production Android wallet, integrate the Jetpack Credential Manager / Digital Credentials APIs where the supported credential format and provider model fit the deployment. Android's current Digital Credentials APIs support issuing and verifying digital credentials, and the Holder API supports OpenID4VP-based credential presentation. See the official Android Identity documentation before shipping.

## Offline mode

The web shell contains a minimal service-worker cache. This is only a resilience layer; it is not a secure credential vault. Production credentials should use platform-secure storage and explicit encryption/key-management policies.

## Recovery

A production recovery system should not export private keys to the VERIX server. Prefer a standards-based recovery design (device-bound keys, passkeys/restore credentials, or an explicit user-controlled backup flow) with clear loss/revocation semantics.
