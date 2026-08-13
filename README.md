# QuantFlow Demo

一个可以直接部署到 Vercel 的 Next.js 量化交易产品 Demo。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:3000

## 部署到 Vercel

1. 把整个项目上传到 GitHub。
2. 登录 https://vercel.com/
3. Add New → Project。
4. 选择 GitHub 中的 quant-demo。
5. 点击 Deploy。

## 注意

这是纯前端演示项目：
- 行情、资产、收益均为模拟数据
- 不连接 Binance、OKX、Aster 等真实交易所
- 不包含真实下单功能
- 机器人启停仅用于演示交互
