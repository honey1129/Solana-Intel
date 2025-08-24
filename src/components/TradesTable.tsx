"use client";
import { Trade } from "@/types";
import { formatNumber } from "@/lib/utils";

export default function TradesTable({ trades }: { trades: Trade[] }) {
    return (
        <div className="overflow-hidden rounded-xl border border-foreground/20">
            <table className="w-full text-sm">
                <thead className="bg-background text-foreground/70">
                <tr>
                    <th className="text-left px-3 py-2 font-medium">时间</th>
                    <th className="text-right px-3 py-2 font-medium">方向</th>
                    <th className="text-right px-3 py-2 font-medium">价格(USDC)</th>
                    <th className="text-right px-3 py-2 font-medium">数量</th>
                    <th className="text-right px-3 py-2 font-medium">成交额</th>
                </tr>
                </thead>
                <tbody>
                {trades.slice().reverse().slice(0, 120).map((t, i) => (
                    <tr key={i} className="border-t border-foreground/20">
                        <td className="px-3 py-2">
                            {new Date(t.ts).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit", second: "2-digit"})}
                        </td>
                        <td className={`px-3 py-2 text-right font-medium ${t.side === "buy" ? "text-emerald-600" : "text-rose-600"}`}>
                            {t.side.toUpperCase()}
                        </td>
                        <td className="px-3 py-2 text-right">{Number(t.price).toFixed(6)}</td>
                        <td className="px-3 py-2 text-right">{formatNumber(t.amount_in, 4)}</td>
                        <td className="px-3 py-2 text-right">${formatNumber(t.amount_out)}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
