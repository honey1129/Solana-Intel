// lib/config.ts
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || ""; // 为空: 走同域代理
export const WS_URL = process.env.NEXT_PUBLIC_WS_URL || "";