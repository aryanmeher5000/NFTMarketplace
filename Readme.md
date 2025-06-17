# 🎨 Art Ocean

**A decentralized NFT marketplace powered by Ethereum**

---

## 📝 Project Overview

I used to think digital art was a scam — until I dove into blockchain technology and truly grasped the value of NFTs. That realization inspired me to build **Art Ocean**: a decentralized platform that empowers artists to showcase and monetize their digital creations through blockchain technology.

**Art Ocean** seamlessly blends modern web technologies with Ethereum smart contracts to deliver a secure and intuitive NFT marketplace. It supports fixed-price sales and on-chain auctions, all accessible through a sleek and responsive user interface.

---

## ⚙️ Features

- 🖼️ Mint, buy, and auction NFTs
- 🔐 Wallet-based login using **Sign-In With Ethereum (SIWE)**
- 📡 Real-time on-chain data via **The Graph**
- 🔁 Automated auction finalization using **Chainlink Automation**
- 💡 Server-rendered pages with smart caching using **React Query**
- 🔧 Developer-friendly architecture with clear separation of concerns

---

## 🚀 Tech Stack

A full-stack dApp built with cutting-edge Web2 and Web3 tools:

### 🔧 Frontend

- **Next.js** (TypeScript) – App framework (SSR + CSR)
- **Shadcn UI** – Accessible, modern UI components
- **React Query** – Data fetching, caching, and revalidation
- **Wagmi** – Web3 wallet integration and contract hooks

### 🔐 Authentication

- **SIWE** – Sign-In With Ethereum (secure, decentralized login)

### ⚙️ Smart Contracts

- **Solidity** – Ethereum smart contract language
- **Hardhat** – Contract development and testing framework
- **Ethers.js** – Ethereum JavaScript SDK

### 📊 Data Layer

- **The Graph** – Blockchain event indexing and querying
- **Alchemy** – Ethereum node provider and NFT metadata API

### 🔁 Automation

- **Chainlink Automation** – Finalize auctions automatically and efficiently

---

## 💪 Challenges I Overcame

- Started with zero knowledge of Next.js and SSR concepts
- Learned and integrated React Query for performant caching
- Understood Ethereum, NFTs, and how blockchain contracts work
- Created secure and optimized Solidity contracts
- Indexed events using The Graph
- Designed an efficient auction system with Chainlink to avoid gas overflows

---

## 📚 What I Learned

- **Efficient Smart Contract Design**: Optimized for gas limits, stack constraints, and readability
- **On-Chain Automation**: Used Chainlink to schedule and finalize auctions in a decentralized way
- **GraphQL & The Graph**: Built subgraphs to listen to and query on-chain data efficiently
- **Server-Side Rendering & Hydration**: Deep dive into SSR, static generation, and client hydration in Next.js

---

## 📦 Getting Started

### Clone the Repository

```bash
git clone https://github.com/aryanmeher5000/NFTMarketplace
cd NFTMarketplace
```

### Install Project Dependencies

```bash
cd marketplace
npm install

cd ../smart_contract
npm install
```

---

## 🛠️ Running the Project Locally

### Start the Application

```bash
cd marketplace
npm run dev
```

### Start a Local Ethereum Network (Hardhat)

```bash
cd smart_contract
npx hardhat node
```

> Optional: You may also use **Ganache** for local blockchain simulation.

---

## 🔐 Authentication

**Art Ocean** uses **Sign-In With Ethereum (SIWE)** to authenticate users directly through their wallets. This passwordless and secure login mechanism ensures that identity and ownership are cryptographically verified, not server-managed.

---

## 🧪 Testing Smart Contracts

You can test the contracts using Hardhat:

```bash
cd smart_contract
npx hardhat test
```

---

## 📦 Production Build

To build the full-stack application for production:

```bash
cd marketplace
npm run build
npm run start
```

---

## 🤝 Contributing & Help

Found an issue? Have a feature idea? Want to contribute?
Feel free to open a GitHub issue or pull request — your support is always appreciated.

---

## 👨‍💻 Author

Crafted with purpose and passion by **Aryan Meher**

---

## 📜 License

This project is licensed under the **[MIT License](LICENSE.md)**.

---

## 🙏 Acknowledgments

Gratitude to those who made this possible:

- **Ethereum Foundation** – for building the foundation of decentralized technology
- **Alchemy** – for reliable APIs and NFT tooling
- **The Graph Protocol** – for enabling powerful decentralized data querying
- **SIWE** – for leading the way in decentralized authentication
- **Hardhat & Wagmi teams** – for outstanding Web3 developer tooling
- **Shadcn UI** – for elegant and developer-friendly components

> And to the global community of digital artists, developers, and decentralization advocates — this platform is for you.
