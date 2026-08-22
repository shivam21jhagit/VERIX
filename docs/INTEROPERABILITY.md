# VERIX — Interoperability Engine

VERIX adds a protocol layer designed around current open standards rather than a proprietary credential exchange.

## Standards target
- W3C Verifiable Credentials Data Model 2.0
- W3C DID Core (v1.0 deployed; v1.1 is tracked as a Candidate Recommendation)
- OpenID for Verifiable Credential Issuance 1.0
- OpenID for Verifiable Presentations 1.0
- W3C Bitstring Status List 1.0 implementation seam

## Implemented in this milestone
- Issuer metadata endpoint
- Pre-authorized-code issuance flow prototype
- Credential endpoint
- Presentation request creation
- Nonce-bound presentation submission
- Credential status endpoint
- Frontend interoperability console

## Explicit limitations
This is not a conformance-certified OpenID4VCI/VP implementation and does not claim production-grade cryptographic proof interoperability. The transport/session layer is separated from the proof suite so a production Data Integrity, SD-JWT VC, or mdoc implementation can be added without redesigning the product.

## Next
1. Select a production credential format/profile (W3C Data Integrity, SD-JWT VC, or mdoc depending on target ecosystem).
2. Implement conformance-tested issuer and verifier flows.
3. Add real wallet key management and secure mobile storage.
4. Add status-list bitstring encoding and signed status resources.
5. Add real presentation proof verification.
