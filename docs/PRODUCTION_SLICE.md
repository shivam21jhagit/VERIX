# VERIX — Production Vertical Slice

This release focuses on making one complete journey measurable and testable:

1. Identity exists
2. Holder owns a credential
3. Credential integrity can be checked
4. A verifier creates a nonce-bound request
5. Holder presents a credential
6. Holder signs a request-bound presentation message
7. Server recovers the signing address
8. Request status is persisted

## Cryptographic boundary
The presentation signature is an application-level EIP-191 proof bound to the verifier request nonce. This is not a replacement for a standards-certified VC proof suite. Use it as a transition layer while implementing a standards-compliant proof format.

## Production checklist
- HTTPS and HSTS
- secrets from a managed secret store
- MongoDB TLS + least privilege
- issuer keys in HSM/KMS or audited wallet infrastructure
- Android Keystore for device keys
- Play Integrity for abuse resistance
- W3C VC 2.0 conformance testing
- OpenID4VCI/OpenID4VP conformance testing
- smart-contract audit
- threat model and penetration test
- privacy/data retention review
- incident response plan
