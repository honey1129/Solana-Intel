// hooks/useTokens.ts
"use client";
import useSWR from "swr";
import { API_BASE } from "@/lib/config";
import { fetcher } from "@/lib/utils";
import { TokenRow } from "@/types";


const MOCK_TOKENS: TokenRow[] = [
    {mint: "So1111...", symbol: "SOL", decimals: 9, verified: true, price: 178.23, liq_usd: 120_000_000, vol_5m: 3_200_000, vol_1h: 15_000_000},
    {mint: "Es9v...", symbol: "USDT", decimals: 6, verified: true, price: 1, liq_usd: 2_100_000_000, vol_5m: 25_000_000, vol_1h: 120_000_000},
    {mint: "Pmpfun...", symbol: "MEME", decimals: 6, verified: false, price: 0.000132, liq_usd: 920_000, vol_5m: 110_000, vol_1h: 680_000},
];


export function useTokens(query: string, verifiedOnly: boolean, useMock: boolean) {
    const url = API_BASE ? `${API_BASE}/tokens?query=${encodeURIComponent(query)}&verified=${verifiedOnly}&limit=100` : "";
    const { data, error, isLoading, mutate } = useSWR<TokenRow[]>(!useMock && url ? url : null, fetcher);
    const fallback = (() => {
        let xs = MOCK_TOKENS;
        if (query) xs = xs.filter(t => (t.symbol || "").toLowerCase().includes(query.toLowerCase()));
        if (verifiedOnly) xs = xs.filter(t => !!t.verified);
        return xs;
    })();
    return { tokens: useMock ? fallback : (data || []), isLoading: !useMock && isLoading, error, refresh: mutate };
}