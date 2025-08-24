"use client";
import { ReactNode } from "react";

export default function Card({
                                 title, icon, children, right,
                             }: { title: string; icon?: ReactNode; right?: ReactNode; children: ReactNode }) {
    return (
        <div className="rounded-2xl shadow-sm border border-foreground/20 bg-background">
            <div className="px-4 py-3 flex items-center justify-between border-b border-foreground/20">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    {icon}{title}
                </div>
                <div>{right}</div>
            </div>
            <div className="p-4">{children}</div>
        </div>
    );
}
