// hooks/useKlines.ts
"use client";
import useSWR from "swr";
import { API_BASE } from "@/lib/config";
import { fetcher } from "@/lib/utils";
import { Kline } from "@/types";


function makeMockKlines(): Kline[] {
    const now = Date.now();
    let p = 178;
    const arr: Kline[] = [];
    for (let i = 60; i >= 0; i--) {
        const t = new Date(now - i * 60_000);
        const o = p + (Math.random() - 0.5) * 0.8;
        const c = o + (Math.random() - 0.5) * 0.6;
        const h = Math.max(o, c) + Math.random() * 0.4;
        const l = Math.min(o, c) - Math.random() * 0.4;
        const vb = Math.random() * 1200 + 300;
        arr.push({window_start: t.toISOString(), open: o, high: h, low: l, close: c, volume_base: vb, volume_quote: vb * c});
        p = c;
    }
    return arr;
}


export function useKlines(baseMint?: string, quoteMint: string = "USDC", useMock?: boolean) {
    const end = Math.floor(Date.now() / 1000);
    const start = end - 3600 * 2; // 2h
    const url = baseMint && API_BASE ? `${API_BASE}/klines?mint_base=${baseMint}&mint_quote=${quoteMint}&interval=1m&start=${start}&end=${end}` : "";
    const { data, error, isLoading, mutate } = useSWR<Kline[]>(!useMock && baseMint && url ? url : null, fetcher, { refreshInterval: 20_000 });
    return { klines: useMock ? makeMockKlines() : (data || []), isLoading: !useMock && isLoading, error, refresh: mutate };
}