# VERIX — Cryptographic Identity Layer

## Implemented
- did:pkh-style identifier derived from an EVM wallet address
- nonce-based authentication challenge
- EIP-191 personal-message signature verification
- single-use, short-lived challenges persisted in MongoDB
- public DID document endpoint
- wallet ownership proof without sending private keys to VERIX

## Security boundary
Private keys remain in the user's wallet. VERIX stores the public wallet address and DID metadata, not the signing key.

## Production hardening before launch
- Use a reviewed DID method and resolver
- Use standards-reviewed verification methods and libraries
- Add domain binding / origin binding to challenges
- Add anti-phishing wallet prompts and replay protection
- Add key rotation / recovery strategy
- Use formal VC/VP proof suites
- Implement audited ZK circuits; do not treat selective disclosure as ZK
- Conduct smart-contract and application security audits
