// types/index.ts
export interface TokenRow {
    mint: string;
    symbol: string;
    decimals: number;
    verified?: boolean;
    price?: number;
    liq_usd?: number;
    vol_5m?: number;
    vol_1h?: number;
}


export interface Kline {
    window_start: string; // ISO
    open: number; high: number; low: number; close: number;
    volume_base: number; volume_quote: number;
}


export interface Trade {
    ts: string; // ISO
    price: number; amount_in: number; amount_out: number; side: "buy" | "sell";
    sig?: string; trader?: string; pool?: string;
}