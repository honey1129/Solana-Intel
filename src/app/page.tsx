"use client";
import React, { useEffect, useMemo, useState } from "react";
import TopBar from "../components/TopBar";
import Card from "../components/Card";
import TokenTable from "../components/TokenTable";
import TradesTable from "../components/TradesTable";
import WalletAndAlerts from "../components/WalletAndAlerts";
import { useTokens } from "@/hooks/useTokens";
import { useKlines } from "@/hooks/useKlines";
import { useRecentTrades } from "@/hooks/useRecentTrades";
import { TokenRow } from "@/types";
import { Database, Activity, TrendingUp, Loader2 } from "lucide-react";
import { API_BASE, WS_URL } from "@/lib/config";
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line, BarChart, Bar } from "recharts";

export default function Page() {
    const [query, setQuery] = useState("");
    const [verifiedOnly, setVerifiedOnly] = useState(true);
    const [mock, setMock] = useState(true);
    const { tokens, isLoading, error, refresh } = useTokens(query, verifiedOnly, mock);
    const [selected, setSelected] = useState<TokenRow | null>(null);

    useEffect(() => { if (!selected && tokens?.length) setSelected(tokens[0]); }, [tokens, selected]);

    const base = selected?.mint;
    const { klines, isLoading: loadingK } = useKlines(base, "USDC", mock);
    const { trades, live } = useRecentTrades(base, "USDC", mock);

    const lineData = useMemo(
        () => klines.map(k => ({
            t: new Date(k.window_start).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"}),
            c: Number(k.close.toFixed(6)),
            v: Number(k.volume_quote.toFixed(2))
        })),
        [klines]
    );

    return (
        <div className="min-h-screen bg-background">
            <TopBar query={query} setQuery={setQuery} mock={mock} setMock={setMock} onRefresh={refresh} />
            <main className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-5 space-y-4">
                    <Card title="热门 Token" icon={<TrendingUp className="w-4 h-4 mr-1"/>} right={
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setVerifiedOnly((v:boolean)=>!v)}
                                className={`text-xs px-2 py-1 rounded border ${verifiedOnly ? "bg-foreground text-background border-foreground" : "bg-background text-foreground/80 border-foreground/20"}`}
                            >
                                {verifiedOnly ? "仅认证" : "全部"}
                            </button>
                        </div>
                    }>
                        {isLoading ? (
                            <div className="space-y-2">
                                {Array.from({length: 8}).map((_,i)=>(
                                    <div key={i} className="grid grid-cols-12 gap-2 items-center">
                                        <div className="animate-pulse bg-foreground/20 rounded h-6 col-span-3"/>
                                        <div className="animate-pulse bg-foreground/20 rounded h-6 col-span-3"/>
                                        <div className="animate-pulse bg-foreground/20 rounded h-6 col-span-3"/>
                                        <div className="animate-pulse bg-foreground/20 rounded h-6 col-span-3"/>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <TokenTable rows={tokens} selected={selected?.mint} onSelect={setSelected} />
                        )}
                        {error && <p className="text-xs text-red-600 mt-2">加载失败（已自动退回本地缓存/可切换 MOCK）</p>}
                    </Card>

                    <Card title="钱包 & 告警">
                        <WalletAndAlerts mock={mock}/>
                    </Card>
                </div>

                <div className="col-span-12 lg:col-span-7 space-y-4">
                    <Card
                        title={`Token 详情 ${selected ? `· ${selected.symbol}` : ""}`}
                        icon={<Activity className="w-4 h-4 mr-1"/>}
                        right={<div className="text-xs text-foreground/70">{live ? "实时" : "离线"}</div>}
                    >
                        {!selected ? (
                            <div className="text-foreground/70 text-sm">请选择左侧 Token</div>
                        ) : (
                            <div className="grid grid-cols-12 gap-4">
                                <div className="col-span-12">
                                    <div className="grid grid-cols-12 gap-4">
                                        <div className="col-span-12 2xl:col-span-8">
                                            <section className="h-[320px]">
                                                {loadingK ? (
                                                    <div className="h-full flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin"/></div>
                                                ) : (
                                                    <ResponsiveContainer width="100%" height="100%">
                                                        <LineChart data={lineData} margin={{left: 10, right: 16, top: 16, bottom: 8}}>
                                                            <CartesianGrid strokeDasharray="3 3" />
                                                            <XAxis dataKey="t" tick={{fontSize: 12}} interval={lineData.length>30?3:0} />
                                                            <YAxis yAxisId="p" tick={{fontSize: 12}} domain={["auto","auto"]}/>
                                                            <Tooltip formatter={(v: number | string | Array<number | string>, n: string | number) => {
                                                                const val = Array.isArray(v) ? Number(v[0]) : Number(v);
                                                                const name = String(n);
                                                                return name === "c" ? [`$${val.toFixed(6)}`, "价格"] : [String(val), "成交额"];
                                                            }}/>
                                                            <Line yAxisId="p" type="monotone" dataKey="c" dot={false} strokeWidth={1.8} />
                                                        </LineChart>
                                                    </ResponsiveContainer>
                                                )}
                                            </section>
                                        </div>
                                        <div className="col-span-12 2xl:col-span-4">
                                            <section className="h-[320px]">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <BarChart data={lineData} margin={{left: 0, right: 8, top: 16, bottom: 8}}>
                                                        <XAxis dataKey="t" hide/>
                                                        <YAxis tick={{fontSize: 12}}/>
                                                        <Tooltip formatter={(v: number | string | Array<number | string>) => {
                                                            const val = Array.isArray(v) ? Number(v[0]) : Number(v);
                                                            return [String(val), "成交额"];
                                                        }}/>
                                                        <Bar dataKey="v" />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </section>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-12">
                                    <TradesTable trades={trades}/>
                                </div>
                            </div>
                        )}
                    </Card>
                </div>
            </main>

            <footer className="max-w-7xl mx-auto px-4 pb-8 text-center text-xs text-foreground/70">
                <div className="flex items-center justify-center gap-2">
                    <Database className="w-3 h-3"/> 后端 API: {API_BASE || "(同域代理 / 未设置)"} · WS: {WS_URL || "(未设置)"}
                </div>
            </footer>
        </div>
    );
}
