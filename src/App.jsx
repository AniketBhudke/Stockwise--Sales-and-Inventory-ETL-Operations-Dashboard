import React, { useMemo, useState } from "react";

const products = [
  { name: "Organic Oat Milk", sku: "BEV-2048", category: "Beverages", stock: 128, change: "+12%", revenue: "$8,420", status: "Healthy", color: "mint" },
  { name: "House Blend Coffee", sku: "BEV-1032", category: "Beverages", stock: 24, change: "−38%", revenue: "$6,180", status: "Reorder", color: "amber" },
  { name: "Almond Butter, 16 oz", sku: "PAN-0891", category: "Pantry", stock: 8, change: "−62%", revenue: "$4,260", status: "Critical", color: "rose" },
  { name: "Sea Salt Crackers", sku: "SNK-0445", category: "Snacks", stock: 86, change: "+4%", revenue: "$3,840", status: "Healthy", color: "mint" },
  { name: "Dark Chocolate Bar", sku: "SNK-0186", category: "Snacks", stock: 42, change: "−8%", revenue: "$3,210", status: "Healthy", color: "mint" },
];

const navItems = [
  { label: "Overview", icon: "grid" },
  { label: "Sales analytics", icon: "chart" },
  { label: "Inventory", icon: "box", badge: "3" },
  { label: "Data quality", icon: "check", badge: "2" },
  { label: "AI review", icon: "spark", badge: "3" },
];

function Icon({ name, size = 18 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    chart: <><path d="M4 19V5" /><path d="M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
    box: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 8 9 5 9-5" /><path d="M3 8v9l9 5 9-5V8" /><path d="M12 13v9" /></>,
    check: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
    upload: <><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M20 16.5v3A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-3" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    arrow: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    refresh: <><path d="M20 7v5h-5" /><path d="M4 17v-5h5" /><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function TrendChart({ period }) {
  const values = period === "7 days"
    ? [23, 30, 26, 39, 34, 43, 37, 51, 45, 59, 52, 65]
    : period === "90 days"
      ? [15, 20, 28, 23, 36, 31, 44, 39, 51, 46, 62, 74]
      : [18, 26, 22, 38, 31, 47, 42, 55, 48, 69, 61, 78];
  const points = values.map((value, index) => `${index * 60},${160 - value * 1.55}`).join(" ");
  const area = `0,160 ${points} 660,160`;
  return (
    <svg className="trend-chart" viewBox="0 0 660 170" preserveAspectRatio="none" role="img" aria-label="Revenue trend chart">
      <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#31a77a" stopOpacity=".18" /><stop offset="100%" stopColor="#31a77a" stopOpacity="0" /></linearGradient></defs>
      {[30, 70, 110, 150].map((y) => <line key={y} x1="0" x2="660" y1={y} y2={y} stroke="#edf1ee" strokeDasharray="4 5" />)}
      <polygon points={area} fill="url(#chartFill)" />
      <polyline points={points} fill="none" stroke="#279b70" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <circle cx="660" cy={160 - values[values.length - 1] * 1.55} r="4" fill="#fff" stroke="#279b70" strokeWidth="3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function App() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [period, setPeriod] = useState("30 days");
  const [search, setSearch] = useState("");
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [reviewedAlerts, setReviewedAlerts] = useState([]);
  const [lastRun, setLastRun] = useState("Today, 9:41 AM");

  const filteredProducts = useMemo(() => products.filter((product) =>
    `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(search.toLowerCase()),
  ), [search]);

  function runPipeline() {
    if (pipelineRunning) return;
    setPipelineRunning(true);
    window.setTimeout(() => {
      setPipelineRunning(false);
      setLastRun("Just now");
    }, 1800);
  }

  const pageTitle = activeNav === "Overview" ? "Good morning, Alex" : activeNav;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setActiveNav("Overview"); }}>
          <span className="brand-mark"><span /><span /><span /></span>
          <span className="brand-name">stockwise<span className="brand-period">.</span></span>
        </a>
        <div className="workspace-switcher">
          <span className="workspace-avatar">N</span>
          <span className="workspace-copy"><strong>Northstar Market</strong><small>Pro workspace</small></span>
          <span className="switcher-chevron"><Icon name="chevron" size={15} /></span>
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button key={item.label} className={`nav-link ${activeNav === item.label ? "active" : ""}`} onClick={() => setActiveNav(item.label)}>
              <Icon name={item.icon} size={18} /><span>{item.label}</span>
              {item.badge && <span className={`nav-badge ${item.label === "AI review" ? "badge-ai" : ""}`}>{item.badge}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="pipeline-card">
            <div className="pipeline-card-top"><span className="pipeline-dot" /><span>Pipeline healthy</span><Icon name="more" size={16} /></div>
            <p>All data sources synced</p>
            <div className="pipeline-progress"><span /></div>
            <div className="pipeline-foot"><span>Last run</span><span>{lastRun}</span></div>
          </div>
          <button className="nav-link settings-link" onClick={() => setActiveNav("Settings")}><span className="settings-icon">⚙</span><span>Settings</span></button>
          <div className="profile">
            <span className="profile-avatar">AM</span>
            <span className="profile-copy"><strong>Alex Morgan</strong><small>Operations manager</small></span>
            <Icon name="more" size={17} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{activeNav}</strong></div>
          <div className="topbar-actions">
            <div className="sync-status"><span className="status-dot" />Synced 4 min ago</div>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setShowNotifications(!showNotifications)}><Icon name="bell" size={18} /><i /></button>
            {showNotifications && <div className="notification-popover"><strong>You’re all caught up</strong><span>We’ll let you know when your next sync is ready.</span></div>}
            <button className="help-button">Help center <Icon name="chevron" size={14} /></button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" />MONDAY, OCTOBER 21, 2024</div>
              <h1>{pageTitle}{activeNav === "Overview" && <span className="wave"> ✦</span>}</h1>
              <p className="welcome-subtitle">{activeNav === "Overview" ? "Here’s what’s happening with your store today." : `Your ${activeNav.toLowerCase()} at a glance.`}</p>
            </div>
            <div className="welcome-actions">
              <button className="secondary-button" onClick={() => setActiveNav("Data quality")}><Icon name="clock" size={16} /> View run history</button>
              <button className="primary-button" onClick={runPipeline} disabled={pipelineRunning}><Icon name={pipelineRunning ? "clock" : "refresh"} size={16} />{pipelineRunning ? "Running pipeline…" : "Run pipeline"}</button>
            </div>
          </section>

          <section className="metrics-grid" aria-label="Business metrics">
            <article className="metric-card">
              <div className="metric-top"><span>Net revenue</span><span className="metric-icon green"><Icon name="chart" size={17} /></span></div>
              <div className="metric-value">$48,294<span className="metric-change positive"><Icon name="arrow" size={13} />12.8%</span></div>
              <div className="metric-foot">vs. $42,812 last month</div>
              <div className="mini-bars" aria-hidden="true">{[28, 38, 32, 50, 42, 59, 50, 68, 61, 80, 72, 92].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span>Orders processed</span><span className="metric-icon violet"><Icon name="box" size={17} /></span></div>
              <div className="metric-value">1,284<span className="metric-change positive"><Icon name="arrow" size={13} />8.2%</span></div>
              <div className="metric-foot">vs. 1,186 last month</div>
              <div className="mini-bars violet-bars" aria-hidden="true">{[48, 38, 60, 42, 68, 51, 73, 56, 82, 61, 72, 92].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span>Low-stock items</span><span className="metric-icon orange"><Icon name="box" size={17} /></span></div>
              <div className="metric-value">03<span className="metric-change negative">Needs attention</span></div>
              <div className="metric-foot">Across 2 product categories</div>
              <div className="stock-indicator"><span /><span /><span /><i>3 of 128 products</i></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span>Data quality score</span><span className="metric-icon blue"><Icon name="check" size={17} /></span></div>
              <div className="metric-value">98.6<span className="metric-unit">%</span><span className="metric-change positive"><Icon name="arrow" size={13} />1.4%</span></div>
              <div className="metric-foot">All critical checks passed</div>
              <div className="quality-track"><span /></div>
            </article>
          </section>

          <section className="content-grid">
            <article className="panel revenue-panel">
              <div className="panel-heading">
                <div><h2>Revenue over time</h2><p>Track how your store is performing</p></div>
                <select aria-label="Revenue time period" value={period} onChange={(event) => setPeriod(event.target.value)}><option>30 days</option><option>7 days</option><option>90 days</option></select>
              </div>
              <div className="chart-summary"><strong>$48,294</strong><span className="metric-change positive"><Icon name="arrow" size={13} />12.8%</span><small>compared to previous period</small></div>
              <div className="chart-wrap"><div className="chart-y-labels"><span>$5k</span><span>$3.5k</span><span>$2k</span><span>$500</span></div><TrendChart period={period} /></div>
              <div className="chart-x-labels"><span>Oct 01</span><span>Oct 05</span><span>Oct 10</span><span>Oct 15</span><span>Oct 20</span><span>Oct 25</span><span>Oct 30</span></div>
            </article>

            <article className="panel pipeline-panel">
              <div className="panel-heading"><div><h2>Data pipeline</h2><p>Sources and sync health</p></div><button className="more-button" aria-label="More pipeline options"><Icon name="more" size={19} /></button></div>
              <div className="source-list">
                <div className="source-row"><span className="source-icon s3-icon">S3</span><span className="source-copy"><strong>AWS S3</strong><small>sales_daily.csv · 2 min ago</small></span><span className="source-state"><i />Synced</span></div>
                <div className="source-row"><span className="source-icon pg-icon">◈</span><span className="source-copy"><strong>PostgreSQL</strong><small>3 tables updated · 2 min ago</small></span><span className="source-state"><i />Synced</span></div>
                <div className="source-row"><span className="source-icon ai-icon"><Icon name="spark" size={17} /></span><span className="source-copy"><strong>AI classification</strong><small>12 records reviewed · 9:41 AM</small></span><span className="source-state"><i />Ready</span></div>
              </div>
              <div className="pipeline-run"><span className="run-icon"><Icon name="refresh" size={15} /></span><span><strong>Last pipeline run</strong><small>{lastRun} · Completed in 2m 14s</small></span><button aria-label="View pipeline details" onClick={() => setActiveNav("Data quality")}><Icon name="chevron" size={16} /></button></div>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel products-panel">
              <div className="panel-heading product-heading">
                <div><h2>Top products</h2><p>Your best performers this month</p></div>
                <label className="search-box"><Icon name="search" size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" aria-label="Search products" /></label>
              </div>
              <div className="table-scroll"><table>
                <thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>IN STOCK</th><th>30D CHANGE</th><th>REVENUE</th><th /></tr></thead>
                <tbody>{filteredProducts.map((product) => <tr key={product.sku}>
                  <td><span className={`product-thumb ${product.color}`}>{product.category === "Beverages" ? "◒" : product.category === "Pantry" ? "◉" : "✳"}</span><span className="product-name"><strong>{product.name}</strong><small>{product.sku}</small></span></td>
                  <td><span className="category-tag">{product.category}</span></td>
                  <td><strong className={product.stock < 15 ? "stock-danger" : ""}>{product.stock}</strong><span className="stock-unit"> units</span></td>
                  <td><span className={product.change.startsWith("+") ? "change-up" : "change-down"}>{product.change}</span></td>
                  <td className="revenue-cell">{product.revenue}</td>
                  <td><span className={`status-pill status-${product.status.toLowerCase()}`}><i />{product.status}</span></td>
                </tr>)}
                {filteredProducts.length === 0 && <tr><td className="empty-row" colSpan="6">No products match “{search}”.</td></tr>}
                </tbody>
              </table></div>
              <button className="view-all-button" onClick={() => setActiveNav("Inventory")}>View all products <Icon name="arrow" size={14} /></button>
            </article>

            <article className="panel ai-panel">
              <div className="panel-heading"><div className="ai-heading"><span className="ai-heading-icon"><Icon name="spark" size={16} /></span><div><h2>AI review queue</h2><p>Needs a human’s eyes</p></div></div><span className="queue-count">{3 - reviewedAlerts.length} new</span></div>
              <div className="ai-alerts">
                {[
                  { id: "mapping", title: "Unmapped product", text: "“Oatmilk Org 1L” may match Organic Oat Milk", tag: "Category mapping", tone: "purple" },
                  { id: "inventory", title: "Unusual stock drop", text: "Almond Butter inventory fell 62% overnight", tag: "Inventory anomaly", tone: "orange" },
                  { id: "units", title: "Unit format changed", text: "“12 pack” detected where “each” was expected", tag: "Data drift", tone: "blue" },
                ].filter((alert) => !reviewedAlerts.includes(alert.id)).map((alert) => (
                  <div className="ai-alert" key={alert.id}><span className={`alert-indicator ${alert.tone}`} /><div className="alert-body"><strong>{alert.title}</strong><p>{alert.text}</p><span className={`alert-tag ${alert.tone}`}>{alert.tag}</span></div><button className="review-button" aria-label={`Mark ${alert.title} as reviewed`} onClick={() => setReviewedAlerts([...reviewedAlerts, alert.id])}>Review</button></div>
                ))}
                {reviewedAlerts.length === 3 && <div className="all-reviewed"><span>✓</span> You’re all caught up</div>}
              </div>
              <button className="view-all-button" onClick={() => setActiveNav("AI review")}>Open review queue <Icon name="arrow" size={14} /></button>
            </article>
          </section>
          <footer className="page-footer"><span>Stockwise Operations</span><span>Data refreshed automatically every 15 minutes</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
