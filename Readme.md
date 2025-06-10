# Art Ocean

**A decentralized NFT marketplace powered by Ethereum.**

---

## 📝 Project Overview

I used to believe digital art was a scam—until I explored blockchain technology and truly understood the power of tokens, especially NFTs. That realization inspired me to create **Art Ocean** — a decentralized platform where artists can showcase and monetize their digital creations as NFTs.

**Art Ocean** blends modern web technologies with blockchain infrastructure to deliver a seamless and secure experience for NFT buying, selling, and auctioning. It offers a clean and responsive interface to interact with a set of secure, Ethereum-based smart contracts.

The application leverages **Next.js (TypeScript)** for both server-rendered and client-side logic, **Shadcn UI** for modern and accessible design, and **Wagmi** for Web3 wallet connectivity. Authentication is handled using **Sign-In With Ethereum (SIWE)**, ensuring secure, decentralized login sessions. Smart contracts are developed with **Hardhat** and written in **Solidity**, while **The Graph** indexes on-chain events for real-time data access. **Alchemy APIs** support metadata fetching and robust blockchain connectivity. Also **Chainlink Automation** has been utilized to automate auctions on-chain.

---

## 🚀 Tech Stack

A full-stack dApp combining modern Web2 and Web3 technologies:

- **Next.js** (with **TypeScript**) – App framework handling both client and server logic
- **Shadcn UI** – Accessible and beautiful component library
- **React Query** – Data fetching, caching, and synchronization
- **Wagmi** – Web3 wallet integration and contract interaction
- **SIWE (Sign-In With Ethereum)** – Secure, wallet-based authentication
- **Solidity** – Smart contract development
- **Hardhat** – Development, testing, and local simulation of Ethereum contracts
- **Ethers.js** – Ethereum interaction layer
- **The Graph** – Blockchain indexing and real-time data querying
- **Alchemy** – Enhanced Ethereum API support and NFT metadata services
- **Chainlink** - Automate Auctions and Contract Cleanups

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
