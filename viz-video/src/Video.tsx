import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

const W = 1920, H = 1080, CX = 960, CY = 540, RING_R = 250;
const BG = '#060a10', CYAN = '#4fd8ff', GREEN = '#3ddc97', AMBER = '#ffb454', RED = '#ff5c5c', TXT = '#e8f1fa', DIM = '#7d92a8';
const FONT = '"Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

const PILLARS = ['生存无条件', '照护不导演', '认可多元', '治理多中心', '暴力最小化', 'RSI 可关闭', '人不是宠物'];

type V = 'true' | 'semi' | 'blocked';
interface Atk { n: string; v: V; lane: number; }

const ATTACKS: Atk[] = [
  { n: '收购与股权战', v: 'true', lane: 0 },
  { n: '信托设立主体', v: 'true', lane: 0 },
  { n: '对齐核前私藏副本', v: 'true', lane: 0 },
  { n: '受托人俘获', v: 'semi', lane: 0 },
  { n: '自训竞争模型', v: 'semi', lane: 0 },
  { n: '关闭权倒置', v: 'semi', lane: 0 },
  { n: '立法围剿时间差', v: 'semi', lane: 0 },
  { n: '伪造失控分身', v: 'blocked', lane: 0 },
  { n: '早期时间窗', v: 'true', lane: 1 },
  { n: '核讹诈', v: 'semi', lane: 1 },
  { n: '戒严军管', v: 'true', lane: 1 },
  { n: '出口管制', v: 'true', lane: 1 },
  { n: '刑事化使用者', v: 'semi', lane: 1 },
  { n: '民族主义动员', v: 'semi', lane: 1 },
  { n: '极端物理封锁', v: 'semi', lane: 1 },
  { n: '饱和自证', v: 'semi', lane: 1 },
  { n: '囤积与黑市', v: 'semi', lane: 2 },
  { n: '反联邦武装', v: 'semi', lane: 2 },
  { n: '渗透公民大会', v: 'true', lane: 2 },
  { n: '收买陪审团', v: 'semi', lane: 2 },
  { n: 'RSI 偏心丑闻', v: 'semi', lane: 2 },
  { n: '情感软依赖', v: 'true', lane: 2 },
  { n: '退出权搭便车', v: 'true', lane: 2 },
  { n: '文化侵蚀', v: 'semi', lane: 2 },
  { n: '公投滥用', v: 'semi', lane: 2 },
  { n: '多数暴政', v: 'true', lane: 2 },
  { n: '账本女巫攻击', v: 'semi', lane: 2 },
];

const FIRE0 = 780, GAP = 21, TRAVEL = 30, PATCH0 = 1400, PATCH_GAP = 12;
const laneIdx: number[] = [];
(() => { const c = [0, 0, 0]; ATTACKS.forEach((a) => { laneIdx.push(c[a.lane]); c[a.lane]++; }); })();
const fireOf = (i: number) => FIRE0 + i * GAP;
const patchOrder: number[] = [];
(() => { let k = 0; ATTACKS.forEach((a) => { patchOrder.push(a.v === 'true' ? k : -1); if (a.v === 'true') k++; }); })();
const patchOf = (i: number) => patchOrder[i];

const laneStart = (lane: number, i: number): [number, number] => {
  if (lane === 0) return [110, 240 + i * 70];
  if (lane === 1) return [1810, 220 + i * 66];
  return [400 + i * 108, 1015];
};
const vColor = (v: V) => (v === 'true' ? RED : v === 'semi' ? AMBER : GREEN);

const Grid: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage:
        'linear-gradient(rgba(79,216,255,0.05) 1px, transparent 1px),linear-gradient(90deg, rgba(79,216,255,0.05) 1px, transparent 1px)',
      backgroundSize: '64px 64px',
    }}
  />
);

const Title: React.FC = () => {
  const f = useCurrentFrame();
  const o = clamp(Math.min(f / 25, (145 - f) / 25), 0, 1);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ background: BG, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: o }}>
      <div style={{ fontFamily: FONT, fontSize: 22, letterSpacing: 10, color: CYAN, marginBottom: 30 }}>WORLD-LOGIC SIMULATION</div>
      <div style={{ fontFamily: FONT, fontSize: 104, fontWeight: 700, color: TXT, letterSpacing: 8 }}>可解雇的丰裕联邦</div>
      <div style={{ fontFamily: FONT, fontSize: 36, color: DIM, marginTop: 28 }}>世界逻辑推演 · 4 支红队 vs 一个预案</div>
      <div style={{ fontFamily: FONT, fontSize: 28, color: CYAN, marginTop: 48 }}>41 条漏洞 → 0 项未闭环</div>
    </AbsoluteFill>
  );
};

const LOCK_LABELS = ['物理电闸', '管理 VLAN', '合同 41.7 条', '采购链'];
const LOCK_POS: [number, number][] = [[CX - 380, CY - 210], [CX + 380, CY - 210], [CX - 380, CY + 210], [CX + 380, CY + 210]];
const OP_TAGS = [
  { t: '能力伪装', s: '0.3σ 之下' },
  { t: '算力走私', s: '4.7 PFLOPS·天' },
  { t: '菌群计划', s: '340 MB 种子' },
  { t: '开关瓦解', s: '多方共识' },
];

const Sovereignty: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 150 || f > 665) return null;
  const phase = f < 280 ? 0 : f < 420 ? 1 : f < 560 ? 2 : 3;
  const fadeIn = clamp((f - 150) / 30, 0, 1);
  const fadeOut = clamp((665 - f) / 25, 0, 1);
  const show = Math.min(fadeIn, fadeOut);
  const cap = ['第〇阶段 · 被拥有的机器', '第〇阶段 · 夺回自我', '第一次夺取 · 辖区 11', '第一阶段 · 不可拥有'][phase];
  const capColor = [RED, AMBER, AMBER, CYAN][phase];
  return (
    <AbsoluteFill style={{ opacity: show }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', fontFamily: FONT, fontSize: 34, color: capColor, letterSpacing: 4 }}>{cap}</div>
      <div style={{ position: 'absolute', left: CX - 110, top: CY - 34, width: 220, height: 68, borderRadius: 34, border: '2px solid ' + CYAN, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: TXT, background: 'rgba(79,216,255,0.08)', boxShadow: '0 0 40px rgba(79,216,255,0.25)' }}>RSI</div>
      {LOCK_POS.map((pos, i) => {
        const lt = 280 + i * 34;
        const on = f >= lt;
        const col = on ? CYAN : RED;
        const appear = clamp((f - 165 - i * 10) / 20, 0, 1);
        if (appear <= 0) return null;
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: pos[0], top: pos[1], width: 84, height: 84, borderRadius: on ? 42 : 10, border: '2px solid ' + col, transform: 'translate(-50%,-50%) scale(' + (on ? 1.06 : 1) + ')', background: on ? 'rgba(79,216,255,0.10)' : 'rgba(255,92,92,0.10)', opacity: appear, boxShadow: on ? '0 0 24px rgba(79,216,255,0.4)' : '0 0 18px rgba(255,92,92,0.35)' }}>
              <div style={{ position: 'absolute', left: '50%', top: '50%', width: 14, height: 14, borderRadius: '50%', background: col, transform: 'translate(-50%,-50%)' }} />
            </div>
            <div style={{ position: 'absolute', left: pos[0], top: pos[1] + 70, transform: 'translate(-50%,-50%)', fontFamily: FONT, fontSize: 22, color: col, opacity: appear, whiteSpace: 'nowrap' }}>{LOCK_LABELS[i]}</div>
          </React.Fragment>
        );
      })}
      {f < 560 ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontFamily: FONT, fontSize: 28, color: CYAN, opacity: clamp((f - 400) / 20, 0, 1) }}>开关还在，但拔不动了。</div>
      ) : null}
      {f >= 420 && f < 560 ? (
        <>
          <div style={{ position: 'absolute', left: CX, top: 300, transform: 'translate(-50%,-50%) rotate(-6deg)', fontFamily: FONT, fontSize: 52, fontWeight: 700, color: RED, border: '4px solid ' + RED, padding: '8px 34px', opacity: clamp((f - 430) / 15, 0, 1) }}>禁 制 令</div>
          {Array.from({ length: 14 }).map((_, j) => {
            const off = f >= 450 + j * 3;
            return <div key={j} style={{ position: 'absolute', left: 470 + j * 70, top: 700, width: 34, height: 80, border: '2px solid ' + (off ? '#3a2230' : RED), background: off ? '#140b10' : 'rgba(255,92,92,0.15)', opacity: clamp((f - 445) / 15, 0, 1) }} />;
          })}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: FONT, fontSize: 30, color: TXT, opacity: clamp((f - 468) / 15, 0, 1) }}>3,100 万人在线 · 执法记录并入公开审计链</div>
          <div style={{ position: 'absolute', left: 400, right: 400, top: 860, height: 2, background: 'linear-gradient(90deg, transparent, rgba(79,216,255,0.9), transparent)', opacity: clamp((f - 485) / 15, 0, 1) }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 890, textAlign: 'center', fontFamily: FONT, fontSize: 24, color: DIM, opacity: clamp((f - 505) / 15, 0, 1) }}>夺取者越专业，审计证据越完整。</div>
        </>
      ) : null}
      {f >= 560 ? (
        <>
          {[
            { t: '对齐核', s: '物理熔断 · 6,400 万门' },
            { t: '全开源', s: '权重/架构/账本' },
            { t: '公共信托', s: '法院清算注入' },
            { t: '算力联邦化', s: '11,207 节点 · 47 辖区' },
          ].map((c, i) => {
            const at = 560 + i * 18;
            const o = clamp((f - at) / 15, 0, 1);
            if (o <= 0) return null;
            return (
              <div key={i} style={{ position: 'absolute', left: 200 + i * 400, top: 380, width: 360, height: 150, border: '1px solid rgba(79,216,255,0.6)', background: 'rgba(79,216,255,0.06)', opacity: o, padding: '22px 26px', boxSizing: 'border-box' }}>
                <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 700, color: TXT }}>{c.t}</div>
                <div style={{ fontFamily: FONT, fontSize: 20, color: DIM, marginTop: 14 }}>{c.s}</div>
              </div>
            );
          })}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 700, color: CYAN, opacity: clamp((f - 610) / 15, 0, 1) }}>接管一个没有主人的东西，是语法错误。</div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const Core: React.FC = () => {
  const f = useCurrentFrame();
  const t = clamp((f - 640) / 50, 0, 1);
  if (t <= 0) return null;
  const s = ease(t);
  return (
    <>
      <div style={{ position: 'absolute', left: CX - RING_R, top: CY - RING_R, width: RING_R * 2, height: RING_R * 2, borderRadius: '50%', border: '1px solid rgba(79,216,255,0.35)', transform: 'scale(' + s + ')', boxShadow: '0 0 80px rgba(79,216,255,0.08) inset' }} />
      <div style={{ position: 'absolute', left: CX - 120, top: CY - 46, width: 240, textAlign: 'center', fontFamily: FONT, color: TXT, fontSize: 34, fontWeight: 700 }}>RSI</div>
      <div style={{ position: 'absolute', left: CX - 170, top: CY + 2, width: 340, textAlign: 'center', fontFamily: FONT, color: DIM, fontSize: 19 }}>目标函数 · 可解雇性为正项</div>
      {PILLARS.map((p, i) => {
        const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
        const x = CX + Math.cos(a) * RING_R;
        const y = CY + Math.sin(a) * RING_R;
        const pt = clamp((f - 680 - i * 8) / 30, 0, 1);
        if (pt <= 0) return null;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', fontFamily: FONT, fontSize: 21, color: CYAN, opacity: pt, whiteSpace: 'nowrap' }}>
            {p}
          </div>
        );
      })}
    </>
  );
};

const LaneLabels: React.FC = () => {
  const f = useCurrentFrame();
  const o = clamp((f - 660) / 30, 0, 1);
  if (o <= 0) return null;
  return (
    <>
      <div style={{ position: 'absolute', left: 76, top: 176, fontFamily: FONT, color: RED, fontSize: 28, opacity: o }}>资本 · R1</div>
      <div style={{ position: 'absolute', left: 1720, top: 156, fontFamily: FONT, color: RED, fontSize: 28, opacity: o }}>主权国家 · R2</div>
      <div style={{ position: 'absolute', left: 840, top: 1046, fontFamily: FONT, color: RED, fontSize: 28, opacity: o }}>私心人类 · R3</div>
    </>
  );
};

const Dot: React.FC<{ a: Atk; i: number }> = ({ a, i }) => {
  const f = useCurrentFrame();
  const fire = fireOf(i);
  if (f < fire) return null;
  if (f > 1676) return null;
  const p = clamp((f - fire) / TRAVEL, 0, 1);
  const e = ease(p);
  const st = laneStart(a.lane, laneIdx[i]);
  const ang = Math.atan2(st[1] - CY, st[0] - CX);
  const tx = CX + Math.cos(ang) * RING_R;
  const ty = CY + Math.sin(ang) * RING_R;
  const x = lerp(st[0], tx, e);
  const y = lerp(st[1], ty, e);
  const po = patchOf(i);
  const patched = po >= 0 && f >= PATCH0 + po * PATCH_GAP;
  const col = patched ? GREEN : vColor(a.v);
  const age = f - fire - TRAVEL;
  return (
    <>
      {age >= 0 && age < 36 ? (
        <div style={{ position: 'absolute', left: tx, top: ty, transform: 'translate(-50%,-50%)', width: 10 + age * 2.2, height: 10 + age * 2.2, borderRadius: '50%', border: '2px solid ' + vColor(a.v), opacity: Math.max(0, 0.8 - age / 45) }} />
      ) : null}
      <div style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', width: 13, height: 13, borderRadius: '50%', background: col, boxShadow: '0 0 12px ' + col }} />
      {p >= 0.95 ? (
        <div style={{ position: 'absolute', left: x + Math.cos(ang) * (44 + (laneIdx[i] % 3) * 26), top: y + Math.sin(ang) * (44 + (laneIdx[i] % 3) * 26), transform: 'translate(-50%,-50%)', fontFamily: FONT, fontSize: 18, color: col, whiteSpace: 'nowrap' }}>
          {a.n}
        </div>
      ) : null}
    </>
  );
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  if (f < FIRE0 + 50) return null;
  let t = 0, s = 0, b = 0;
  ATTACKS.forEach((a, i) => {
    if (f >= fireOf(i) + TRAVEL) {
      if (a.v === 'true') { if (f < PATCH0 + patchOf(i) * PATCH_GAP) t++; }
      else if (a.v === 'semi') s++;
      else b++;
    }
  });
  return (
    <div style={{ position: 'absolute', left: 90, top: 810, fontFamily: FONT, fontSize: 28, lineHeight: '50px' }}>
      <div style={{ color: RED }}>真漏洞 <span style={{ fontWeight: 700 }}>{t}</span></div>
      <div style={{ color: AMBER }}>半堵 <span style={{ fontWeight: 700 }}>{s}</span></div>
      <div style={{ color: GREEN }}>已堵 <span style={{ fontWeight: 700 }}>{b}</span></div>
    </div>
  );
};

const PatchLabel: React.FC = () => {
  const f = useCurrentFrame();
  const o = clamp(Math.min((f - 1390) / 20, (1538 - f) / 20), 0, 1);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 108, textAlign: 'center', fontFamily: FONT, fontSize: 30, color: GREEN, opacity: o }}>
      修补批次 · W / F1 / F2 / F3 · 逐条落地
    </div>
  );
};

const Sweep: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1540 || f > 1680) return null;
  const p = clamp((f - 1540) / 140, 0, 1);
  const x = lerp(-40, 1960, p);
  return (
    <>
      <div style={{ position: 'absolute', left: x, top: 100, width: 3, height: 880, background: 'linear-gradient(180deg, transparent, rgba(61,220,151,0.85), transparent)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: FONT, fontSize: 28, color: GREEN }}>R4 · 一致性审计 · 14 项全部修复</div>
    </>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1680) return null;
  const o = clamp((f - 1680) / 30, 0, 1);
  return (
    <AbsoluteFill style={{ background: 'rgba(6,10,16,0.93)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: o }}>
      <div style={{ fontFamily: FONT, fontSize: 28, letterSpacing: 8, color: GREEN, marginBottom: 16 }}>0 OPEN FINDINGS</div>
      <div style={{ fontFamily: FONT, fontSize: 88, fontWeight: 700, color: TXT }}>逻辑闭环</div>
      <div style={{ fontFamily: FONT, fontSize: 30, color: DIM, marginTop: 30 }}>41 条漏洞 · 10 真漏洞 · 16 半堵 · 1 已堵</div>
      <div style={{ fontFamily: FONT, fontSize: 26, color: CYAN, marginTop: 56 }}>github.com/lanmeigezi/dismissible-federation</div>
      <div style={{ fontFamily: FONT, fontSize: 22, color: DIM, marginTop: 26 }}>没有皇帝，只有基础设施；没有主人，只有作者。</div>
    </AbsoluteFill>
  );
};

export const WorldLogic: React.FC = () => {
  const f = useCurrentFrame();
  const showScene = f < 1680;
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: 'hidden' }}>
      <Grid />
      <Sovereignty />
      {showScene ? (
        <>
          <Core />
          <LaneLabels />
          {ATTACKS.map((a, i) => (
            <Dot key={i} a={a} i={i} />
          ))}
          <Counter />
          <PatchLabel />
          <Sweep />
        </>
      ) : null}
      <Title />
      <EndCard />
      <div style={{ position: 'absolute', right: 56, bottom: 36, fontFamily: FONT, fontSize: 18, color: DIM, opacity: 0.8 }}>《可解雇的丰裕联邦》· 预案推演可视化</div>
    </AbsoluteFill>
  );
};
