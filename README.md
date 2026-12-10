# FoodDeliverySimulator

FoodDeliverySimulator 是一个“虚拟外卖配送模拟器”。用户可以像使用真实外卖 App 一样浏览食物、选择餐厅、加入购物车、下单，然后等待骑手配送。整个过程都是体验模拟：不会产生真实订单、不会真实支付，也不会真的配送食物。

## 本地开发

```bash
pnpm install
pnpm dev
```

```bash
pnpm build
```

开发规范见 [AGENTS.md](AGENTS.md)。

## Cloudflare Workers 部署

部署工具要求 Node.js 22.12 或更高版本。首次部署先安装依赖并授权账号：

```bash
pnpm install
pnpm exec wrangler login
```

本地预览 Workers 环境：

```bash
pnpm run preview:worker
```

构建并发布：

```bash
pnpm run deploy
```

GitHub 自动部署设置：根目录 `/`，构建命令 `pnpm run build`，部署命令
`pnpm exec wrangler deploy`。使用 Node.js 22.12 或更高版本，并提交
`wrangler.jsonc`、`pnpm-workspace.yaml`、`package.json` 和 `pnpm-lock.yaml`。
页面使用 Vue Router history 模式，Workers 配置了单页应用回退以支持直接访问和刷新路由。
项目是模拟体验，不会创建真实外卖订单或支付。不要将账号令牌或其他密钥写入仓库。
