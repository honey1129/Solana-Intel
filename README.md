Solana Intel – 前端（Next.js + React）

一个 GMGN 风格的 Solana 实时交易情报面板。包含热门 Token 列表、K 线、实时成交、钱包画像、告警入口，并集成 Solana 钱包登录（Wallet Adapter）。支持本地 MOCK 数据与后端 LIVE 接口一键切换。

✨ 功能特性

🔎 热门 Token 列表：价格、成交量、流动性、一键切换认证/全部

📈 Token 详情：1m K线 + 成交额柱状图（Recharts）

⚡ 实时成交：WebSocket 订阅（或 Mock 模式）

👛 钱包入口：查询持仓成本/盈亏（Mock 或后端）

🔔 告警表单：价格突破/鲸鱼转账/新池创建（前端表单；后端接入即可）

🪪 钱包登录：Phantom / Solflare（Backpack 可选）

🎨 统一主题：bg-background / text-foreground，暗色模式自动跟随系统

🧩 工程化拆分：components/、hooks/、lib/、types/、app/

🧱 技术栈

Next.js (App Router) + React 18

Tailwind（兼容 v4 写法，支持 v3）

SWR 数据拉取 / 缓存

Recharts 图表

lucide-react 图标

@solana/wallet-adapter 家族（react / react-ui / wallets / web3.js）