 "use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, BarChart3, Bot, ChevronDown,
  CircleDollarSign, Gauge, LayoutDashboard, Menu, Play, Pause, Plus,
  Settings2, ShieldCheck, Sparkles, TrendingUp, Wallet, X, Zap
} from "lucide-react";

type BotItem = {
  id: number;
  name: string;
  pair: string;
  strategy: string;
  status: "运行中" | "已暂停";
  pnl: number;
  roi: number;
  risk: "低" | "中" | "高";
};

const initialBots: BotItem[] = [
  { id: 1, name: "BTC 稳健网格", pair: "BTC/USDT", strategy: "网格策略", status: "运行中", pnl: 1286.42, roi: 12.86, risk: "中" },
  { id: 2, name: "ETH 趋势捕捉", pair: "ETH/USDT", strategy: "趋势策略", status: "运行中", pnl: 842.18, roi: 8.42, risk: "中" },
  { id: 3, name: "SOL 马丁增强", pair: "SOL/USDT", strategy: "马丁策略", status: "已暂停", pnl: -184.36, roi: -1.84, risk: "高" },
];

const markets = [
  ["BTC/USDT", "$118,520", "+2.36%", true],
  ["ETH/USDT", "$4,320", "+1.82%", true],
  ["SOL/USDT", "$182.40", "-0.53%", false],
  ["BNB/USDT", "$812.60", "+0.94%", true],
];

export default function Home() {
  const [active, setActive] = useState("概览");
  const [bots, setBots] = useState(initialBots);
  const [modal, setModal] = useState(false);
  const [notice, setNotice] = useState("");

  const totalPnl = useMemo(() => bots.reduce((sum, b) => sum + b.pnl, 0), [bots]);

  function toggleBot(id: number) {
    setBots((items) => items.map((b) => b.id === id ? { ...b, status: b.status === "运行中" ? "已暂停" : "运行中" } : b));
    setNotice("机器人状态已更新（Demo 模式）");
    setTimeout(() => setNotice(""), 2200);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Sparkles size={18} /></div>
          <div><b>QuantFlow</b><span>AI QUANT LAB</span></div>
        </div>
        <nav>
          {[
            ["概览", LayoutDashboard], ["量化机器人", Bot], ["市场行情", Activity],
            ["策略中心", Gauge], ["交易记录", BarChart3], ["资产管理", Wallet],
          ].map(([label, Icon]: any) => (
            <button key={label} className={active === label ? "nav-item active" : "nav-item"} onClick={() => setActive(label)}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure"><ShieldCheck size={18}/><div><b>Demo 环境</b><span>不会连接真实交易所</span></div></div>
          <button className="nav-item"><Settings2 size={18}/> 系统设置</button>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <button className="mobile-menu"><Menu size={21}/></button>
          <div>
            <div className="eyebrow">AI QUANT TRADING</div>
            <h1>{active}</h1>
          </div>
          <div className="top-actions">
            <span className="live-dot"><i/> 模拟行情</span>
            <button className="avatar">Q</button>
          </div>
        </header>

        <div className="container">
          {notice && <div className="toast">{notice}</div>}

          <section className="hero">
            <div>
              <div className="eyebrow">PORTFOLIO VALUE</div>
              <div className="hero-value">$128,426.80 <span className="positive">+8.64%</span></div>
              <p>今日收益 <b>+$2,386.42</b> · 策略运行 24h</p>
            </div>
            <button className="primary" onClick={() => setModal(true)}><Plus size={18}/> 创建机器人</button>
          </section>

          <section className="stats-grid">
            <Stat icon={CircleDollarSign} label="总资产" value="$128,426.80" change="+8.64%" />
            <Stat icon={TrendingUp} label="累计收益" value="+$18,642.20" change="+16.98%" />
            <Stat icon={Bot} label="运行机器人" value={bots.filter(b => b.status === "运行中").length.toString()} change="稳定运行" />
            <Stat icon={Zap} label="策略胜率" value="72.6%" change="+4.8%" />
          </section>

          <div className="two-col">
            <section className="panel chart-panel">
              <div className="panel-head"><div><h2>资产表现</h2><span>近 30 天</span></div><button className="select">30D <ChevronDown size={14}/></button></div>
              <div className="chart">
                <div className="chart-grid"/><svg viewBox="0 0 800 250" preserveAspectRatio="none">
                  <defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopOpacity=".25"/><stop offset="100%" stopOpacity="0"/></linearGradient></defs>
                  <path d="M0 205 C60 215 75 170 125 182 S190 145 230 158 S285 115 330 138 S380 95 425 120 S470 92 510 106 S560 72 605 89 S665 48 710 62 S760 35 800 45 L800 250 L0 250Z" fill="url(#fill)"/>
                  <path d="M0 205 C60 215 75 170 125 182 S190 145 230 158 S285 115 330 138 S380 95 425 120 S470 92 510 106 S560 72 605 89 S665 48 710 62 S760 35 800 45" fill="none" stroke="currentColor" strokeWidth="3"/>
                </svg>
                <div className="chart-labels"><span>7/15</span><span>7/22</span><span>7/29</span><span>8/05</span><span>8/13</span></div>
              </div>
            </section>

            <section className="panel">
              <div className="panel-head"><div><h2>市场行情</h2><span>模拟实时数据</span></div><button className="text-btn">查看全部</button></div>
              <div className="market-list">{markets.map((m) => (
                <div className="market-row" key={m[0] as string}>
                  <div className="coin"><span>{(m[0] as string)[0]}</span><b>{m[0] as string}</b></div>
                  <strong>{m[1] as string}</strong>
                  <span className={m[3] ? "positive" : "negative"}>{m[2] as string}</span>
                </div>
              ))}</div>
            </section>
          </div>

          <section className="panel bots-panel">
            <div className="panel-head"><div><h2>我的量化机器人</h2><span>{bots.length} 个策略实例</span></div><button className="text-btn" onClick={() => setActive("量化机器人")}>管理机器人 →</button></div>
            <div className="bot-table">
              <div className="table-head"><span>机器人</span><span>策略</span><span>状态</span><span>收益</span><span>ROI</span><span>操作</span></div>
              {bots.map((b) => (
                <div className="table-row" key={b.id}>
                  <div><b>{b.name}</b><small>{b.pair}</small></div>
                  <span className="tag">{b.strategy}</span>
                  <span className={b.status === "运行中" ? "status running" : "status paused"}><i/>{b.status}</span>
                  <span className={b.pnl >= 0 ? "positive bold" : "negative bold"}>{b.pnl >= 0 ? "+" : ""}${Math.abs(b.pnl).toLocaleString()}</span>
                  <span className={b.roi >= 0 ? "positive" : "negative"}>{b.roi >= 0 ? "+" : ""}{b.roi}%</span>
                  <button className="icon-btn" onClick={() => toggleBot(b.id)} title="切换状态">{b.status === "运行中" ? <Pause size={16}/> : <Play size={16}/>}</button>
                </div>
              ))}
            </div>
          </section>

          <div className="footer-note">QuantFlow Demo · 所有数据均为模拟数据，不构成投资建议</div>
        </div>
      </section>

      {modal && <div className="modal-backdrop" onClick={() => setModal(false)}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <button className="close" onClick={() => setModal(false)}><X size={19}/></button>
          <div className="modal-icon"><Bot size={23}/></div>
          <h2>创建量化机器人</h2>
          <p>这是一个纯前端 Demo。创建后不会连接任何真实交易账户。</p>
          <label>机器人名称<input defaultValue="新量化机器人" /></label>
          <label>交易对<select defaultValue="BTC/USDT"><option>BTC/USDT</option><option>ETH/USDT</option><option>SOL/USDT</option></select></label>
          <label>策略<select defaultValue="网格策略"><option>网格策略</option><option>马丁策略</option><option>趋势策略</option></select></label>
          <button className="primary full" onClick={() => { setModal(false); setNotice("机器人创建成功（Demo 模式）"); setTimeout(() => setNotice(""), 2200); }}>创建并启动</button>
        </div>
      </div>}
    </main>
  );
}

function Stat({ icon: Icon, label, value, change }: any) {
  return <div className="stat-card"><div className="stat-icon"><Icon size={19}/></div><span>{label}</span><b>{value}</b><small className="positive">{change}</small></div>;
}