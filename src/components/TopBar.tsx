// components/TopBar.tsx
"use client";
import { Search, PlugZap, RefreshCw } from "lucide-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { clsx } from "@/lib/utils";
import React from "react";


export default function TopBar({
                                   query,
                                   setQuery,
                                   mock,
                                   setMock,
                                   onRefresh,
                               }: {
    query: string;
    setQuery: (s: string) => void;
    mock: boolean;
    setMock: React.Dispatch<React.SetStateAction<boolean>>;
    onRefresh?: () => void;
}) {
    return (
        <header className="sticky top-0 z-10 border-b border-foreground/20 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/50">
            <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="font-bold tracking-tight">Solana Intel</div>
                    <span className="px-2 py-1 text-xs rounded-full border bg-background border-foreground/20 text-foreground/80">Solana</span>
                    <span className="px-2 py-1 text-xs rounded-full border bg-background border-foreground/20 text-foreground/80">Beta</span>
                </div>
                <div className="flex-1 max-w-xl mx-4">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-foreground/20 bg-background">
                        <Search className="w-4 h-4 text-foreground/70"/>
                        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索 Token（如 SOL）" className="flex-1 outline-none text-sm"/>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onRefresh?.()}
                        className="group inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-full border border-foreground/20 hover:bg-background/80 hover:cursor-pointer"
                        aria-label="刷新"
                    >
                        {/* 只在 hover 时旋转一圈（0.6s），用 group-hover 让整个按钮区域触发动画 */}
                        <RefreshCw className="w-4 h-4 group-hover:animate-[spin_.9s_linear]" />
                        刷新
                    </button>
                    <button onClick={()=>setMock((v:boolean)=>!v)} className={clsx("inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-full border", mock?"border-foreground text-foreground bg-foreground/10":"border-foreground/20")}>{mock? <><PlugZap className="w-4 h-4"/>MOCK</> : <>LIVE</>}</button>
                    {/* 钱包连接按钮（自动适配 Phantom / Solflare / Backpack 等） */}
                    <WalletMultiButton className="!h-9 !px-3 !rounded-full !text-sm !bg-foreground !text-background hover:!opacity-90" />
                </div>
            </div>
        </header>
    );
}