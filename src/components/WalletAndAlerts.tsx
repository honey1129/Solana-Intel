"use client";
import { useState, useCallback } from "react";
import { Loader2, Wallet, Bell } from "lucide-react";
import { API_BASE } from "@/lib/config";
import { fetcher, formatNumber } from "@/lib/utils";

export default function WalletAndAlerts({ mock }: { mock: boolean }){
    const [addr, setAddr] = useState("");
    const [mint, setMint] = useState("So1111...");
    const [loading, setLoading] = useState(false);
    const [pnl, setPnl] = useState<{cost?: number; unrealized?: number; realized?: number}>({});

    const query = useCallback(async () => {
        setLoading(true);
        try {
            if (!addr) return;
            if (!API_BASE || mock) {
                const cost = 1200 + Math.random()*500, ur = (Math.random()-0.5)*300, rr = (Math.random()-0.5)*200;
                setPnl({cost, unrealized: ur, realized: rr});
            } else {
                const res = await fetcher(`${API_BASE}/wallets/${addr}/pnl?mint=${mint}`);
                setPnl(res);
            }
        } finally { setLoading(false); }
    }, [addr, mint, mock]);

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-2">
                <input placeholder="钱包地址（Base58）" value={addr} onChange={e=>setAddr(e.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-foreground/20 outline-none"/>
                <input placeholder="Mint（默认SOL）" value={mint} onChange={e=>setMint(e.target.value)} className="w-full sm:w-64 px-3 py-2 rounded-lg border border-foreground/20 outline-none"/>
                <button onClick={query} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border bg-foreground text-background hover:opacity-90">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin"/> : <Wallet className="w-4 h-4"/>}
                    查询
                </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-background border border-foreground/20">
                    <div className="text-xs text-foreground/70">持仓成本</div>
                    <div className="text-lg font-semibold">${formatNumber(pnl.cost)}</div>
                </div>
                <div className="p-3 rounded-xl bg-foreground/10 border border-foreground/20">
                    <div className="text-xs text-foreground">未实现盈亏</div>
                    <div className="text-lg font-semibold text-foreground">${formatNumber(pnl.unrealized)}</div>
                </div>
                <div className="p-3 rounded-xl bg-foreground/10 border border-foreground/20">
                    <div className="text-xs text-foreground">已实现盈亏</div>
                    <div className="text-lg font-semibold text-foreground">${formatNumber(pnl.realized)}</div>
                </div>
            </div>

            <div className="mt-1 p-3 rounded-xl border border-foreground/20 bg-background">
                <div className="flex items-center gap-2 text-sm font-semibold mb-2"><Bell className="w-4 h-4"/> 新建告警（示例）</div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <select className="px-3 py-2 rounded-lg border border-foreground/20">
                        <option value="price">价格突破</option>
                        <option value="whale_tx">鲸鱼转账</option>
                        <option value="new_pool">新池创建</option>
                    </select>
                    <input placeholder="参数（如：> 180）" className="px-3 py-2 rounded-lg border border-foreground/20"/>
                    <input placeholder="通知渠道（如：tg:@me）" className="px-3 py-2 rounded-lg border border-foreground/20"/>
                    <button className="px-3 py-2 rounded-lg border border-foreground/20 bg-background hover:bg-background/80">保存</button>
                </div>
            </div>
        </div>
    );
}
