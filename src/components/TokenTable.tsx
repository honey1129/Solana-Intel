"use client";
import { TokenRow } from "@/types";
import { clsx, formatNumber } from "@/lib/utils";

export default function TokenTable({
                                       rows, selected, onSelect,
                                   }: { rows: TokenRow[]; selected?: string | null; onSelect: (t: TokenRow) => void; }) {
    return (
        <div className="overflow-hidden rounded-xl border border-foreground/20">
            <table className="w-full text-sm">
                <thead className="bg-background text-foreground/70">
                <tr>
                    <th className="text-left px-3 py-2 font-medium">Token</th>
                    <th className="text-right px-3 py-2 font-medium">价格</th>
                    <th className="text-right px-3 py-2 font-medium">5m量</th>
                    <th className="text-right px-3 py-2 font-medium">1h量</th>
                    <th className="text-right px-3 py-2 font-medium">流动性</th>
                </tr>
                </thead>
                <tbody>
                {rows.map((r)=>{
                    const isSel = selected === r.mint;
                    return (
                        <tr
                            key={r.mint}
                            onClick={()=>onSelect(r)}
                            className={clsx(
                                "cursor-pointer border-t border-foreground/20 hover:bg-background/80",
                                isSel && "bg-foreground/5"
                            )}
                        >
                            <td className="px-3 py-2 font-medium">
                                {r.symbol}
                                {r.verified ? (
                                    <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-foreground/10 text-foreground border border-foreground/20">verified</span>
                                ) : null}
                            </td>
                            <td className="px-3 py-2 text-right">{formatNumber(r.price, r.price && r.price < 1 ? 6 : 2)}</td>
                            <td className="px-3 py-2 text-right">{formatNumber(r.vol_5m)}</td>
                            <td className="px-3 py-2 text-right">{formatNumber(r.vol_1h)}</td>
                            <td className="px-3 py-2 text-right">${formatNumber(r.liq_usd)}</td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}
