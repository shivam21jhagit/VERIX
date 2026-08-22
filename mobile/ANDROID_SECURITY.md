# Android security implementation target

VERIX should use Android Keystore for production private-key protection. Android documents that Keystore key material can be non-exportable and optionally hardware-backed. Sensitive operations should require recent user authentication where appropriate.

Do not treat the browser vault as equivalent to Android Keystore. The current Capacitor shell is a web wrapper; native Keystore integration belongs in the generated Android project.

Recommended production milestones:
- Keystore EC key pair
- biometric/user-auth requirement
- key attestation where supported
- Play Integrity for high-risk API actions
- Digital Asset Links for the website/app association
