// hooks/useRecentTrades.ts
"use client";
import { useEffect, useRef, useState } from "react";
import { API_BASE, WS_URL } from "@/lib/config";
import { fetcher } from "@/lib/utils";
import { Trade } from "@/types";


type TradesWsIn =
    | { channel: "trades"; data: Trade }
    | { op?: string; [k: string]: any };


function makeMockTrades(): Trade[] {
    const res: Trade[] = [];
    const now = Date.now();
    for (let i = 0; i < 60; i++) {
        const ts = new Date(now - i * 15_000).toISOString();
        const price = 177 + Math.sin(i / 5) * 1.5 + (Math.random() - 0.5) * 0.6;
        const side = Math.random() > 0.5 ? "buy" : "sell";
        const amount_in = Math.random() * 5 + 0.1;
        const amount_out = amount_in * price;
        res.push({ ts, price, amount_in, amount_out, side });
    }
    return res.reverse();
}


export function useRecentTrades(baseMint?: string, quoteMint: string = "USDC", useMock: boolean = false) {
    const [trades, setTrades] = useState<Trade[]>(useMock ? makeMockTrades() : []);
    const [live, setLive] = useState<boolean>(false);
    const wsRef = useRef<WebSocket | null>(null);

    // 初始拉取（REST）
    useEffect(() => {
        if (useMock || !API_BASE || !baseMint) return;
        const abort = new AbortController();
        (async () => {
            try {
                const since = Math.floor(Date.now() / 1000) - 3600; // 最近1小时
                const url = `${API_BASE}/trades?mint_base=${baseMint}&mint_quote=${quoteMint}&since=${since}&limit=200`;
                const xs: Trade[] = await fetcher(url);
                if (!abort.signal.aborted) setTrades(xs.slice(-200));
            } catch {/* ignore */}
        })();
        return () => abort.abort();
    }, [baseMint, quoteMint, useMock]);


    // WebSocket 实时
    useEffect(() => {
        if (useMock || !baseMint) return;
        if (typeof window === "undefined" || !WS_URL) return; // SSR/无WS


        const ws = new window.WebSocket(WS_URL);
        wsRef.current = ws;


        ws.onopen = () => {
            setLive(true);
            const sub = { op: "subscribe", channel: "trades", mint_base: baseMint, mint_quote: quoteMint };
            ws.send(JSON.stringify(sub));
        };
        ws.onclose = () => setLive(false);
        ws.onerror = () => setLive(false);


        ws.onmessage = (ev: MessageEvent) => {
            const handle = (raw: string) => {
                try {
                    const msg = JSON.parse(raw) as TradesWsIn;
                    if ((msg as any)?.channel === "trades" && (msg as any)?.data) {
                        const t = (msg as any).data as Trade;
                        setTrades((prev) => [...prev, t].slice(-300));
                    }
                } catch {/* ignore */}
            };
            if (typeof ev.data === "string") {
                handle(ev.data);
            } else if (ev.data instanceof Blob) {
                ev.data.text().then(handle).catch(() => {});
            } else if (ev.data instanceof ArrayBuffer) {
                const raw = new TextDecoder().decode(new Uint8Array(ev.data));
                handle(raw);
            }
        };


    return () => {
        try { ws.close(); } catch {}
    };
}, [baseMint, quoteMint, useMock]);


    // Mock 实时
    useEffect(() => {
        if (!useMock) return;
        const id = window.setInterval(() => {
            setTrades((prev) => {
                const last = prev[prev.length - 1] ?? { ts: new Date().toISOString(), price: 177, amount_in: 1, amount_out: 177, side: "buy" as const };
                const price = last.price + (Math.random() - 0.5) * 0.5;
                const side = Math.random() > 0.5 ? "buy" : "sell";
                const amount_in = Math.random() * 3 + 0.05;
                const amount_out = amount_in * price;
                return [...prev.slice(-299), { ts: new Date().toISOString(), price, amount_in, amount_out, side }];
            });
        }, 2000);
        return () => clearInterval(id);
    }, [useMock]);


return { trades, live };
}