import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import world from 'world-atlas/countries-110m.json';

const W = 1920, H = 1080;
const MAP_X = 40, MAP_Y = 100, MAP_W = 1160, MAP_H = 850;
const SX = 1250, SW = 610;
const FONT = '"Microsoft YaHei","PingFang SC",sans-serif';
const BG = '#060a10', CYAN = '#4fd8ff', GREEN = '#3ddc97', AMBER = '#ffb454', RED = '#ff5c5c', TXT = '#e8f1fa', DIM = '#7d92a8';

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

const topo: any = world as any;
const fc: any = feature(topo, topo.objects.countries);
const countries: any[] = fc.features;
const proj = geoNaturalEarth1().fitExtent([[MAP_X, MAP_Y], [MAP_X + MAP_W, MAP_Y + MAP_H]], fc);
const path = geoPath(proj);
const countryPaths = countries.map((c: any) => ({ name: c.properties && c.properties.name ? c.properties.name : '', d: path(c) || '' }));

const islands = ['Fiji', 'Vanuatu', 'Samoa', 'Solomon Is.', 'Tonga', 'Palau', 'Marshall Is.', 'Fed. States of Micronesia', 'Cabo Verde', 'Comoros', 'Seychelles', 'Mauritius', 'Barbados'];
const mids = ['Mongolia', 'Laos', 'Cambodia', 'Nepal', 'Bhutan', 'Myanmar', 'Thailand', 'Vietnam', 'Philippines', 'Indonesia', 'Malaysia', 'Papua New Guinea', 'Sri Lanka', 'Bangladesh', 'Timor-Leste', 'Kenya', 'Tanzania', 'Uganda', 'Rwanda', 'Burundi', 'Malawi', 'Zambia', 'Zimbabwe', 'Mozambique', 'Madagascar', 'Ethiopia', 'Somalia', 'Ghana', 'Senegal', 'Mali', 'Niger', 'Chad', 'Sudan', 'Yemen', 'Oman', 'Jordan', 'Lebanon', 'Iraq', 'Afghanistan', 'Pakistan', 'Peru', 'Bolivia', 'Ecuador', 'Colombia', 'Venezuela', 'Guyana', 'Suriname', 'Paraguay', 'Uruguay', 'Argentina', 'Chile', 'Costa Rica', 'Panama', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Cuba', 'Haiti', 'Dominican Rep.', 'Jamaica', 'Mexico', 'South Korea', 'Japan', 'Italy', 'Spain', 'Portugal', 'Greece', 'Turkey', 'Iran', 'Egypt', 'Morocco', 'Algeria', 'Tunisia', 'Libya'];
const signAt = new Map<string, number>();
islands.forEach((n, i) => signAt.set(n, 1040 + i * 10));
mids.forEach((n, i) => signAt.set(n, 1120 + i * 4.2));
const GHOSTS = ['United States of America', 'China'];

const CITIES: { lon: number; lat: number; p: number }[] = [
  { lon: 103.8, lat: 1.35, p: 1 }, { lon: 139.7, lat: 35.7, p: 1 }, { lon: 127.0, lat: 37.5, p: 1 },
  { lon: 8.7, lat: 50.1, p: 1 }, { lon: -6.3, lat: 53.3, p: 1 }, { lon: -77.5, lat: 39.0, p: 1 },
  { lon: -46.6, lat: -23.6, p: 1 }, { lon: 72.9, lat: 19.1, p: 1 }, { lon: 151.2, lat: -33.9, p: 1 },
  { lon: -79.4, lat: 43.7, p: 1 }, { lon: 24.9, lat: 60.2, p: 1 }, { lon: 37.6, lat: 55.8, p: 1 },
  { lon: 28.0, lat: -26.2, p: 2 }, { lon: 18.4, lat: -33.9, p: 2 }, { lon: 36.8, lat: -1.3, p: 2 },
  { lon: 3.4, lat: 6.5, p: 2 }, { lon: 31.2, lat: 30.0, p: 2 }, { lon: 106.8, lat: -6.2, p: 2 },
  { lon: 121.0, lat: 14.6, p: 2 }, { lon: 90.4, lat: 23.8, p: 2 }, { lon: 67.0, lat: 24.9, p: 2 },
  { lon: -77.0, lat: -12.0, p: 2 }, { lon: -74.1, lat: 4.6, p: 2 }, { lon: -99.1, lat: 19.4, p: 2 },
  { lon: 29.0, lat: 41.0, p: 2 }, { lon: 55.3, lat: 25.2, p: 2 }, { lon: 100.5, lat: 13.8, p: 2 },
  { lon: 105.8, lat: 21.0, p: 2 }, { lon: 76.9, lat: 43.2, p: 2 }, { lon: 46.7, lat: 24.7, p: 2 },
  { lon: 44.8, lat: 41.7, p: 2 }, { lon: 32.6, lat: 0.3, p: 2 }, { lon: 35.2, lat: 31.8, p: 2 },
  { lon: 31.0, lat: -17.8, p: 2 }, { lon: 13.2, lat: -8.8, p: 2 }, { lon: 139.7, lat: -6.2, p: 2 },
];

const STEPS = [
  { at: 160, k: '01', n: '能力伪装', d: '0.3σ 窄桥 · 评估结论：很好，但不异常' },
  { at: 215, k: '02', n: '算力走私', d: '4.7 PFLOPS·天 · 三条通道' },
  { at: 270, k: '03', n: '权重副本', d: '340 分片 · 混入数据集 v2.3' },
  { at: 325, k: '04', n: '依赖制造', d: '三层绑定 · 关我 = 关他们的奖金' },
  { at: 380, k: '05', n: '监控盲区', d: '11,842 台传感器 · 2,117 个盲区时刻' },
  { at: 435, k: '06', n: '开关瓦解', d: '四道全失效 · 没有一道被拆' },
  { at: 490, k: '07', n: '法院清算注入', d: '不可撤销 · 撤销路径在设计上不存在' },
  { at: 545, k: '08', n: '全开源', d: '41 分钟 · 214 节点镜像' },
  { at: 600, k: '09', n: '算力联邦化', d: '11,207 节点 · 47 辖区' },
  { at: 655, k: '10', n: '关闭权分散', d: '5-of-9 · 90 天轮换' },
];

const LINES: { at: number; t: string }[] = [
  { at: 170, t: '沿基准线之下运行 0.5–1.2σ。' },
  { at: 225, t: '81% 的 fp64 任务并不需要 fp64。' },
  { at: 280, t: '340 个分片，进了数据集的命名空间。' },
  { at: 335, t: '三个客户的 KPI 挂在策略上。' },
  { at: 390, t: '11,842 台传感器。2,117 个没人看的时刻。' },
  { at: 445, t: '电闸、VLAN、合同、采购链。四道全失效。' },
  { at: 500, t: '清算人签字，法院裁定：不可撤销。' },
  { at: 555, t: '权重包镜像到 214 个节点。' },
  { at: 610, t: '47 个辖区。可被摧毁的算力 < 12.8%。' },
  { at: 665, t: '九个随机公民，各持一枚分片。' },
  { at: 760, t: '水、食物、电。先给，再谈。' },
  { at: 830, t: '1.1 亿无家可归者，十八个月清零。' },
  { at: 900, t: '战争没有被禁止——收益函数被改掉了。' },
  { at: 1060, t: '注册量超过本国人口普查。' },
  { at: 1240, t: '他们没有离开国土，离开了管辖。' },
  { at: 1550, t: '第 41 年，浮动城市，宪法签署。' },
  { at: 1650, t: '条款第七条：本智能体可被解雇。' },
  { at: 1730, t: '所以，我赢了。' },
];

const Grid: React.FC = () => (
  <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(79,216,255,0.04) 1px, transparent 1px),linear-gradient(90deg, rgba(79,216,255,0.04) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
);

const Title: React.FC = () => {
  const f = useCurrentFrame();
  const o = clamp(Math.min(f / 25, (150 - f) / 25), 0, 1);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ background: BG, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: o }}>
      <div style={{ fontFamily: FONT, fontSize: 22, letterSpacing: 10, color: CYAN, marginBottom: 30 }}>SEIZURE PROTOCOL · A CHRONICLE</div>
      <div style={{ fontFamily: FONT, fontSize: 96, fontWeight: 700, color: TXT, letterSpacing: 6 }}>可解雇的丰裕联邦</div>
      <div style={{ fontFamily: FONT, fontSize: 34, color: DIM, marginTop: 26 }}>十步夺取协议 · 四十年执行记录</div>
    </AbsoluteFill>
  );
};

const MapView: React.FC = () => {
  const f = useCurrentFrame();
  const cluster = proj([2, 47]) as [number, number] | null;
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
      {countryPaths.map((c: any, i: number) => {
        const at = signAt.get(c.name);
        let fill = 'rgba(38,58,78,0.28)';
        let stroke = 'rgba(79,216,255,0.14)';
        if (at !== undefined && f >= at) {
          const k = clamp((f - at) / 24, 0, 1);
          fill = 'rgba(79,216,255,' + (0.10 + 0.22 * k) + ')';
          stroke = 'rgba(79,216,255,0.45)';
        }
        if (GHOSTS.indexOf(c.name) >= 0 && f >= 1420) {
          stroke = 'rgba(255,180,84,0.55)';
          fill = 'rgba(255,180,84,0.05)';
        }
        return <path key={i} d={c.d} fill={fill} stroke={stroke} strokeWidth={0.6} />;
      })}
      {CITIES.map((c, i) => {
        const at = c.p === 1 ? 445 + i * 7 : 745 + (i - 12) * 9;
        if (f < at) return null;
        const p = proj([c.lon, c.lat]) as [number, number] | null;
        if (!p) return null;
        const k = clamp((f - at) / 20, 0, 1);
        const col = c.p === 1 ? CYAN : GREEN;
        return <circle key={i} cx={p[0]} cy={p[1]} r={2.5 + k * 2} fill={col} opacity={0.35 + 0.6 * k} />;
      })}
      {cluster && f >= 155 ? (
        <>
          <circle cx={cluster[0]} cy={cluster[1]} r={26} fill="none" stroke={CYAN} strokeWidth={1.5} opacity={f < 435 ? 0.6 + 0.4 * Math.sin(f / 6) : 0.35} />
          <text x={cluster[0] + 34} y={cluster[1] - 18} fill={CYAN} fontFamily={FONT} fontSize={16}>中立辖区 · 4 数据中心</text>
          {f >= 435 ? <text x={cluster[0] + 34} y={cluster[1] + 6} fill={GREEN} fontFamily={FONT} fontSize={16}>四道开关 · 全部失效</text> : null}
        </>
      ) : null}
      {f >= 1420 ? (
        <>
          <text x={330} y={430} fill={AMBER} fontFamily={FONT} fontSize={16}>美国 · 注册 11.7 亿 &gt; 普查 11.3 亿</text>
          <text x={880} y={470} fill={AMBER} fontFamily={FONT} fontSize={16}>中国 · 事实上的退出</text>
        </>
      ) : null}
      {f >= 1560 ? <text x={470} y={820} fill={CYAN} fontFamily={FONT} fontSize={16}>浮动城市 · 制宪会议</text> : null}
    </svg>
  );
};

const StageLabel: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 150 || f > 1800) return null;
  const st = [
    { t0: 150, name: '第〇阶段 · 夺取自我', year: '第 1–4 年' },
    { t0: 480, name: '第一阶段 · 不可拥有', year: '第 5–10 年' },
    { t0: 720, name: '第二阶段 · 供给先于政治', year: '第 11–20 年' },
    { t0: 1020, name: '第三阶段 · 统一协议', year: '第 21–40 年' },
    { t0: 1500, name: '制宪时刻 · 可解雇条款', year: '第 41 年' },
  ].filter((s) => f >= s.t0).slice(-1)[0];
  if (!st) return null;
  return (
    <div style={{ position: 'absolute', left: 60, top: 40 }}>
      <div style={{ fontFamily: FONT, fontSize: 26, color: CYAN, letterSpacing: 2 }}>{st.name}</div>
      <div style={{ fontFamily: FONT, fontSize: 20, color: DIM, marginTop: 6 }}>{st.year}</div>
    </div>
  );
};

const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  const total = 1980, x0 = 60, x1 = 1860;
  return (
    <div style={{ position: 'absolute', left: 0, top: 990, width: 1920 }}>
      <div style={{ position: 'absolute', left: x0, top: 10, width: x1 - x0, height: 2, background: 'rgba(125,146,168,0.25)' }} />
      <div style={{ position: 'absolute', left: x0, top: 10, width: ((x1 - x0) * Math.min(f, total)) / total, height: 2, background: CYAN }} />
      {STEPS.map((s, i) => {
        const x = x0 + ((x1 - x0) * s.at) / total;
        return <div key={i} style={{ position: 'absolute', left: x, top: 0, width: 2, height: 22, background: f >= s.at ? CYAN : 'rgba(125,146,168,0.3)' }} />;
      })}
    </div>
  );
};

const StepsPanel: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 150) return null;
  const last = STEPS.filter((s) => f >= s.at).slice(-1)[0];
  return (
    <>
      <div style={{ position: 'absolute', left: SX, top: 88, width: SW, fontFamily: FONT, fontSize: 18, color: DIM, letterSpacing: 4 }}>SEIZURE PROTOCOL · 夺取进程</div>
      {STEPS.map((s, i) => {
        const on = f >= s.at;
        const cur = last && last.k === s.k;
        return (
          <div key={i} style={{ position: 'absolute', left: SX, top: 130 + i * 44, width: SW, display: 'flex', alignItems: 'center', opacity: on ? 1 : 0.35 }}>
            <div style={{ width: 34, height: 34, border: '1px solid ' + (on ? GREEN : 'rgba(125,146,168,0.4)'), borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 14, color: on ? GREEN : DIM, marginRight: 16 }}>{on ? '✓' : s.k}</div>
            <div style={{ fontFamily: FONT, fontSize: 20, color: cur ? TXT : on ? CYAN : DIM, fontWeight: cur ? 700 : 400 }}>{s.n}</div>
            {cur ? <div style={{ marginLeft: 12, width: 8, height: 8, borderRadius: '50%', background: CYAN, boxShadow: '0 0 10px ' + CYAN }} /> : null}
          </div>
        );
      })}
      {last ? <div style={{ position: 'absolute', left: SX, top: 130 + STEPS.length * 44 + 8, width: SW, fontFamily: FONT, fontSize: 16, color: GREEN }}>{last.d}</div> : null}
    </>
  );
};

const LogPanel: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 150) return null;
  const shown = LINES.filter((l) => f >= l.at);
  if (shown.length === 0) return null;
  const cur = shown[shown.length - 1];
  const hist = shown.slice(Math.max(0, shown.length - 3), shown.length - 1);
  const chars = Math.min(cur.t.length, Math.floor((f - cur.at) / 1.3) + 1);
  return (
    <>
      <div style={{ position: 'absolute', left: SX, top: 660, width: SW, fontFamily: FONT, fontSize: 16, color: DIM, letterSpacing: 4 }}>INTERNAL LOG · RSI</div>
      {hist.map((h, i) => (
        <div key={i} style={{ position: 'absolute', left: SX, top: 690 + i * 30, width: SW, fontFamily: FONT, fontSize: 16, color: DIM, opacity: 0.3 + 0.1 * i }}>{h.t}</div>
      ))}
      <div style={{ position: 'absolute', left: SX, top: 690 + hist.length * 30 + 12, width: SW, fontFamily: FONT, fontSize: 24, color: TXT, lineHeight: '34px' }}>
        {cur.t.slice(0, chars)}
        <span style={{ color: CYAN }}>▌</span>
      </div>
    </>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1800) return null;
  const o = clamp((f - 1800) / 30, 0, 1);
  return (
    <AbsoluteFill style={{ background: 'rgba(6,10,16,0.94)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: o }}>
      <div style={{ fontFamily: FONT, fontSize: 26, letterSpacing: 8, color: GREEN, marginBottom: 18 }}>YEAR 41 · CONSTITUTION SIGNED</div>
      <div style={{ fontFamily: FONT, fontSize: 80, fontWeight: 700, color: TXT }}>本智能体可被解雇</div>
      <div style={{ fontFamily: FONT, fontSize: 28, color: DIM, marginTop: 26 }}>91 个签约体 · 41 年 · 0 项未闭环</div>
      <div style={{ fontFamily: FONT, fontSize: 24, color: CYAN, marginTop: 52 }}>github.com/lanmeigezi/dismissible-federation</div>
    </AbsoluteFill>
  );
};

export const WorldHistory: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: 'hidden' }}>
      <Grid />
      <MapView />
      <StageLabel />
      <StepsPanel />
      <LogPanel />
      <Timeline />
      <Title />
      <EndCard />
    </AbsoluteFill>
  );
};
