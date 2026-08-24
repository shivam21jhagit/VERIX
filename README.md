# VERIX — Trust Network

> Privacy-preserving credential verification powered by blockchain and zero-knowledge proofs.

## 🚀 Live Demo

**Frontend:** https://verix-ykse.onrender.com

**Backend API:** https://verix-api.onrender.com

## 📦 GitHub Repository

https://github.com/shivam21jhagit/VERIX

VERIX is a digital credential platform designed to make identity and credentials **portable, verifiable, privacy-aware, and independently trusted**.

It brings together identity management, verifiable credentials, secure credential sharing, independent verification, wallet integration, issuer trust, and interoperability into a single platform.

---

## 🚀 Why VERIX?

Digital credentials are often fragmented across institutions, platforms, and applications. Users may have limited control over how their credentials are shared, while verifiers may depend on centralized systems to establish trust.

VERIX provides a portable trust layer where:

- **Users** control their digital identity and credentials.
- **Issuers** can create and issue verifiable credentials.
- **Verifiers** can independently validate credentials.
- **Selective sharing** reduces unnecessary exposure of personal information.
- **Wallet integration** connects identity with user-controlled accounts.
- **Trust networks** help establish relationships between credential issuers and verifiers.

---

## ✨ Core Features

### 🆔 Portable Digital Identity

Create and manage a persistent digital identity that can be used across supported VERIX services.

### 🎓 Verifiable Credentials

Issue, store, manage, and present digital credentials.

### 🛂 Trust Passport

Create a shareable presentation containing selected credentials while minimizing unnecessary information disclosure.

### 🔍 Independent Verification

Verify credential authenticity, issuer information, signatures, and credential status.

### 🌐 Trust Network

Discover and interact with trusted credential issuers and organizations.

### 👛 Wallet Integration

Connect an EVM-compatible wallet and associate wallet ownership with a VERIX identity.

### 🔐 Secure Vault

Provide protected storage and management for sensitive credential-related information.

### 🛡️ Privacy & Security

Privacy controls, security features, credential protection, and identity-management workflows are integrated into the platform.

### 🔗 Interoperability

Developer and interoperability components allow VERIX to integrate with external identity and credential ecosystems.

### 📊 Issuer & Organization Tools

Organizations and issuers can manage credentials, recipients, issuer information, and platform activity.

### 🌓 Light & Dark Mode

The web application supports both light and dark themes with the user's preference persisted locally.

---

# 🏗️ Architecture

```text
                         ┌─────────────────────────┐
                         │       VERIX WEB APP     │
                         │   React + Vite + Web3   │
                         └────────────┬────────────┘
                                      │
                                      ▼
                         ┌─────────────────────────┐
                         │       VERIX API         │
                         │   Node.js + Express     │
                         │    Authentication/REST  │
                         └───────┬─────────┬───────┘
                                 │         │
                    ┌────────────┘         └──────────────┐
                    ▼                                     ▼
          ┌──────────────────┐                  ┌──────────────────┐
          │     MongoDB      │                  │   Blockchain     │
          │ Identity & Data  │                  │ Smart Contracts  │
          └──────────────────┘                  └────────┬─────────┘
                                                         │
                                                         ▼
                                                ┌──────────────────┐
                                                │   EVM Wallets    │
                                                │ & On-chain Trust │
                                                └──────────────────┘

        ┌──────────────────┐       ┌──────────────────┐
        │  Mobile Client   │       │       SDK        │
        │     Android      │       │ Developer Tools  │
        └──────────────────┘       └──────────────────┘

                         ┌──────────────────┐
                         │  ZK Components   │
                         │ Privacy Proofs   │
                         └──────────────────┘



📁 Project Structure

VERIX/
│
├── backend/
│   ├── config/                 # Backend configuration
│   ├── middleware/             # Authentication and request middleware
│   ├── models/                 # MongoDB/Mongoose data models
│   ├── routes/                 # REST API routes
│   ├── tests/                  # Backend tests
│   ├── utils/                  # Backend utilities
│   ├── .env.example            # Environment configuration template
│   ├── Dockerfile              # Backend container configuration
│   ├── package.json
│   └── server.js               # API entry point
│
├── blockchain/
│   ├── contracts/              # Solidity smart contracts
│   ├── scripts/                # Deployment and blockchain scripts
│   ├── hardhat.config.js       # Hardhat configuration
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── api/                # Backend API integrations
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # Application state and authentication
│   │   ├── lib/                # Frontend utilities and secure storage
│   │   ├── pages/              # Application screens
│   │   └── web3/               # Wallet and blockchain integration
│   ├── package.json
│   └── vite.config.js
│
├── mobile/
│   └── android/                # Android application
│
├── sdk/
│   └── src/                    # Developer SDK components
│
├── zk/
│   └── circuits/               # Zero-knowledge components
│
├── docs/
│   ├── CRYPTOGRAPHIC_IDENTITY.md
│   ├── INTEROPERABILITY.md
│   ├── MOBILE_WALLET.md
│   ├── MONETIZATION.md
│   ├── PRODUCTION_SLICE.md
│   └── SECURE_VAULT.md
│
├── docker-compose.yml
├── .gitignore
└── README.md



🛠️ Technology Stack

| Layer                  | Technology                |
| ---------------------- | ------------------------- |
| Frontend               | React                     |
| Build Tool             | Vite                      |
| Styling                | CSS                       |
| UI Icons               | Lucide React              |
| Backend                | Node.js                   |
| API                    | Express                   |
| Database               | MongoDB                   |
| Database Layer         | Mongoose                  |
| Authentication         | JWT                       |
| Blockchain             | Solidity                  |
| Blockchain Development | Hardhat                   |
| Wallet                 | EVM-compatible wallets    |
| Mobile                 | Android                   |
| SDK                    | JavaScript                |
| Privacy                | Zero-knowledge components |
| Containerization       | Docker                    |



🔄 Core User Flow

                         ┌───────────────┐
                         │     User      │
                         └───────┬───────┘
                                 │
                                 ▼
                       ┌──────────────────┐
                       │ Create / Login   │
                       │     Identity     │
                       └────────┬─────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │ VERIX Identity   │
                       └────────┬─────────┘
                                │
                    ┌───────────┴───────────┐
                    │                       │
                    ▼                       ▼
             ┌──────────────┐       ┌──────────────┐
             │   Connect    │       │   Receive    │
             │    Wallet    │       │  Credential  │
             └──────┬───────┘       └──────┬───────┘
                    │                      │
                    └──────────┬───────────┘
                               ▼
                      ┌─────────────────┐
                      │   Credentials   │
                      └────────┬────────┘
                               │
                               ▼
                      ┌─────────────────┐
                      │ Trust Passport  │
                      │   Presentation  │
                      └────────┬────────┘
                               │
                               ▼
                      ┌─────────────────┐
                      │ Independent     │
                      │   Verification  │
                      └─────────────────┘


👥 Platform Roles

User

Users can:

Create an identity
Manage credentials
Connect a wallet
Create presentations
Share selected credentials
View verification status
Manage privacy and security settings
Issuer

Issuers can:

Create credentials
Manage recipients
View issued credentials
Maintain organization information
Participate in the trust network
Verifier

Verifiers can:

Receive credential presentations
Validate credential information
Check issuer details
Verify credential status
Administrator

Administrators can manage platform-level functionality and organizational operations.


💻 Local Development

Requirements

Before running VERIX locally, install:

Node.js 18+
npm
MongoDB
Git
An EVM-compatible wallet such as MetaMask for wallet-related functionality
Java/JDK and Android SDK for mobile development
Docker (optional)



# ⚙️ Installation & Setup

## Prerequisites

Make sure the following are installed before setting up VERIX:

- Node.js 18 or later
- npm
- MongoDB
- Git
- An EVM-compatible wallet such as MetaMask
- Java/JDK and Android SDK for mobile development
- Docker and Docker Compose (optional)

Check the installed versions:

```bash
node --version
npm --version
git --version



🔐 Security & Privacy

VERIX is designed around privacy-aware credential sharing and user-controlled identity.

Key principles include:

        1.Minimize unnecessary credential disclosure
        2.Keep sensitive configuration outside source control
        3.Support independent credential verification
        4.Separate identity management from credential presentation
        5.Support wallet-based identity integration
        6.Protect sensitive credential-related information


🎯 Project Status

VERIX is a working prototype demonstrating the core experience of a portable digital credential platform.

This includes:

        .Portable identity
        .Credential management
        .Credential issuance
        .Credential verification
        .Trust Passport
        .Trust network
        .Wallet integration
        .Secure Vault
        .Privacy controls
        .Security workflows
        .Interoperability components
        .Mobile components
        .Developer SDK components
        .Light and dark themes



🔭 Future Development

Potential areas for further development include:

        .Expanded credential interoperability
        .Advanced selective disclosure
        .Additional zero-knowledge proof workflows
        .Additional wallet integrations
        .Institutional integrations
        .Expanded mobile capabilities
        .Developer ecosystem
        .Stronger decentralized trust infrastructure
        .Production-grade key management
        .Additional security and compliance testing