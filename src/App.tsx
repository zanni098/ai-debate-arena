import { useState, useRef, useEffect } from 'react';
import './styles.css';

interface Message { agent: 'advocate' | 'skeptic' | 'judge' | 'system'; text: string; round?: number; }

const ADV = [
  "Automation gives a small team leverage before payroll risk rises. A three-person startup running four AI agents effectively has seven workers without seven salaries.",
  "The cost of a single operations hire can fund infrastructure that scales without retraining. Agents don't need onboarding.",
  "Early adopters gain compounding advantages. The team that automates today has six months of learning by the time competitors catch up."
];
const SKP = [
  "Poorly scoped agents create invisible operational debt. When the founder who set up the automation leaves, nobody understands the pipelines.",
  "Agent outputs require human review loops that small teams underestimate. You replace one full-time role with half a role supervising a system nobody trusts.",
  "The tooling ecosystem changes every quarter. Investing heavily now risks premature lock-in to abstractions that won't survive."
];
const VERDICTS = [
  { label: 'Leverage', winner: 'Advocate', reason: 'Force multiplication argument is strong.' },
  { label: 'Risk', winner: 'Skeptic', reason: 'Operational debt concern is valid.' },
  { label: 'Timing', winner: 'Split', reason: 'Staged adoption with documentation is the best path.' },
];

export default function App() {
  const [claim, setClaim] = useState('');
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [running, setRunning] = useState(false);
  const [round, setRound] = useState(0);
  const [judged, setJudged] = useState(false);
  const [votes, setVotes] = useState({ a: 0, s: 0 });
  const [voted, setVoted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' }); }, [msgs, judged]);

  function go() {
    const topic = claim.trim() || 'Small startups should use AI agents before hiring an operations team.';
    if (!claim.trim()) setClaim(topic);
    setMsgs([{ agent: 'system', text: `Debate: "${topic}"` }]);
    setRound(0); setJudged(false); setRunning(true); setVoted(false); setVotes({ a: 0, s: 0 });
    timers.current = [];
    let d = 500;
    for (let r = 0; r < 3; r++) {
      d += 800;
      const rr = r;
      timers.current.push(setTimeout(() => { setRound(rr + 1); setMsgs(p => [...p, { agent: 'system', text: `— Round ${rr + 1} —`, round: rr + 1 }]); }, d));
      d += 1200;
      timers.current.push(setTimeout(() => setMsgs(p => [...p, { agent: 'advocate', text: ADV[rr], round: rr + 1 }]), d));
      d += 1500;
      timers.current.push(setTimeout(() => setMsgs(p => [...p, { agent: 'skeptic', text: SKP[rr], round: rr + 1 }]), d));
    }
    d += 1000;
    timers.current.push(setTimeout(() => { setJudged(true); setRunning(false); }, d));
  }

  const st: Record<string, { bg: string; border: string; label: string; icon: string }> = {
    advocate: { bg: '#0a1a2e', border: '#1e40af', label: 'Advocate', icon: '🟦' },
    skeptic: { bg: '#1a0a0a', border: '#991b1b', label: 'Skeptic', icon: '🟥' },
    system: { bg: 'transparent', border: 'transparent', label: '', icon: '' },
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a14', color: '#e2e8f0', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ borderBottom: '1px solid #1e293b', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #8a3ffc, #00a6a6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>⚔️</div>
        <span style={{ fontWeight: 700, fontSize: 18 }}>AI Debate Arena</span>
        {round > 0 && <span style={{ fontSize: 12, color: '#8a3ffc', background: '#1a1030', padding: '2px 10px', borderRadius: 4 }}>Round {round}/3</span>}
      </header>
      <main style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          <input value={claim} onChange={e => setClaim(e.target.value)} placeholder="Enter a claim to debate…" style={{ flex: 1, background: '#111827', border: '1px solid #1e293b', borderRadius: 8, padding: '12px 16px', color: '#e2e8f0', fontSize: 14 }} />
          <button onClick={go} disabled={running} style={{ padding: '12px 24px', background: running ? '#334155' : 'linear-gradient(135deg, #8a3ffc, #6d28d9)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: running ? 'not-allowed' : 'pointer' }}>
            {running ? 'Debating…' : '⚔️ Start Debate'}
          </button>
        </div>
        <div ref={ref} style={{ background: '#0f1219', border: '1px solid #1e293b', borderRadius: 12, padding: 20, minHeight: 400, maxHeight: 500, overflowY: 'auto' }}>
          {msgs.length === 0 && <p style={{ color: '#475569', textAlign: 'center', marginTop: 80 }}>Enter a claim and start a debate.</p>}
          {msgs.map((m, i) => {
            if (m.agent === 'system') return <div key={i} style={{ textAlign: 'center', color: '#64748b', fontSize: 13, padding: '12px 0', fontWeight: 600 }}>{m.text}</div>;
            const s = st[m.agent];
            return (
              <div key={i} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 8, padding: 14, marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: s.border, marginBottom: 6 }}>{s.icon} {s.label}</div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>{m.text}</p>
              </div>
            );
          })}
          {judged && (
            <div style={{ marginTop: 16, background: '#1a1a0a', border: '1px solid #854d0e', borderRadius: 10, padding: 18 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#eab308', marginBottom: 14 }}>⚖️ Judge's Ruling</div>
              {VERDICTS.map((v, i) => (
                <div key={i} style={{ marginBottom: 10, padding: '8px 12px', background: '#111', borderRadius: 6 }}>
                  <span style={{ fontWeight: 700, color: '#eab308' }}>{v.label}:</span>{' '}
                  <span style={{ color: v.winner === 'Advocate' ? '#3b82f6' : v.winner === 'Skeptic' ? '#ef4444' : '#94a3b8' }}>{v.winner}</span>
                  <span style={{ color: '#94a3b8' }}> — {v.reason}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        {judged && (
          <div style={{ marginTop: 16, background: '#111827', border: '1px solid #1e293b', borderRadius: 10, padding: 18, textAlign: 'center' }}>
            <p style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>Who made the stronger argument?</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button onClick={() => { if (!voted) { setVotes(p => ({ ...p, a: p.a + 1 })); setVoted(true); } }} disabled={voted} style={{ padding: '10px 28px', background: voted ? '#1e293b' : '#1e40af', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: voted ? 'default' : 'pointer' }}>🟦 Advocate</button>
              <button onClick={() => { if (!voted) { setVotes(p => ({ ...p, s: p.s + 1 })); setVoted(true); } }} disabled={voted} style={{ padding: '10px 28px', background: voted ? '#1e293b' : '#991b1b', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: voted ? 'default' : 'pointer' }}>🟥 Skeptic</button>
            </div>
            {voted && <p style={{ marginTop: 10, fontSize: 13, color: '#64748b' }}>Thanks for voting!</p>}
          </div>
        )}
      </main>
    </div>
  );
}
