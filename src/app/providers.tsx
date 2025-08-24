// app/providers.tsx
"use client";
import { useMemo } from "react";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { PhantomWalletAdapter, SolflareWalletAdapter } from "@solana/wallet-adapter-wallets";
import { BackpackWalletAdapter } from "@solana/wallet-adapter-backpack";
import { clusterApiUrl, Commitment } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css"; // Wallet UI 样式


export default function Providers({ children }: { children: React.ReactNode }) {
    const network = (process.env.NEXT_PUBLIC_SOLANA_NETWORK || "mainnet-beta") as "mainnet-beta" | "devnet" | "testnet";
    const endpoint = process.env.NEXT_PUBLIC_SOLANA_RPC || clusterApiUrl(network);
    const wallets = useMemo(() => [
        new PhantomWalletAdapter(),
        new SolflareWalletAdapter(),
        new BackpackWalletAdapter(),
    ], []);
    const commitment: Commitment = "confirmed";


    return (
        <ConnectionProvider endpoint={endpoint} config={{ commitment }}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>{children}</WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    );
}