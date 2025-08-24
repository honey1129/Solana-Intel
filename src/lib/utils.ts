// lib/utils.ts
export function clsx(...xs: (string | false | null | undefined)[]) {
    return xs.filter(Boolean).join(" ");
}


export function formatNumber(n?: number | string, digits = 2) {
    if (n == null) return "-";
    const num = typeof n === "string" ? parseFloat(n) : n;
    if (!isFinite(num)) return String(n);
    if (Math.abs(num) >= 1e9) return (num / 1e9).toFixed(digits) + "B";
    if (Math.abs(num) >= 1e6) return (num / 1e6).toFixed(digits) + "M";
    if (Math.abs(num) >= 1e3) return (num / 1e3).toFixed(digits) + "K";
    return num.toFixed(digits);
}


export const fetcher = (url: string) => fetch(url, { cache: "no-store" }).then(async (r) => {
    if (!r.ok) throw new Error(await r.text().catch(() => r.statusText));
    return r.json();
});