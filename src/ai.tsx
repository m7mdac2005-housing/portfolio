import React, { useEffect, useRef, useState } from 'react';
import { facts, answer } from './lab';

facts.push(
    { id: 'security', q: 'How does he handle security?', k: ['security', 'secure', 'safe', 'captcha', 'password', 'https', 'sanitize', 'turnstile', 'protect'], a: 'On SakanTolab: secrets kept in environment files, HTTPS forced, input sanitizing, parameterized queries, rate limiting, strong password rules, Cloudflare Turnstile captcha on login, register and contact, and no auto-login.' },
    { id: 'stats', q: 'Any numbers I should know?', k: ['numbers', 'stats', 'statistics', 'views', 'followers', 'subscribers', 'tables', 'metrics', 'results'], a: 'SakanTolab has a 58-table database. In the first week (Nov 29 2026 report) his Zone 14 page reached about 6.4K views and 12 new followers, Hena El Tareekh 2.7K views and 5 subscribers, AI Unlocked 1.3K views and 19 subscribers.' },
    { id: 'olist', q: 'What did he find in the Olist project?', k: ['olist', 'brazil', 'paulo', 'delivery', 'logistics', 'bottleneck', 'bottlenecks', 'ecommerce', 'marketplace'], a: 'In the Olist 360 BI project he combined sales, marketing and logistics data for Brazil\'s largest marketplace, found delivery bottlenecks in Sao Paulo, and pointed to where distribution hubs would help.' },
    { id: 'ai', q: 'Does he work with AI?', k: ['ai', 'gemini', 'llm', 'chatgpt', 'artificial', 'intelligence', 'assistant', 'automation'], a: 'Yes. SakanTolab has a chat assistant built on Gemini, he runs an AI explainer channel (AI Unlocked), and SakanTolab was built with AI-assisted development with him as product owner and tester. The tools on this page are rule-based and run in your browser, no LLM.' },
);

export const GO: Record<string, string> = { who: 'about', where: 'about', skills: 'skills', sql: 'skills', powerbi: 'projects', python: 'skills', projects: 'projects', sakan: 'work', depi: 'path', freelance: 'projects', certs: 'path', edu: 'path', lang: 'about', channels: 'ops', contact: 'contact', avail: 'contact', security: 'work', stats: 'ops', olist: 'projects', ai: 'lab' };
export const GO_LABEL: Record<string, string> = { about: 'About', skills: 'Skills graph', projects: 'Projects', work: 'Case study', path: 'Timeline', ops: 'Live stats', contact: 'Contact', lab: 'AI studio' };

export function jump(id: string) {
    const el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

type Msg = { me: boolean; t: string; go?: string };
export function AssistantBox({ onGo, compact = false, seed }: { onGo?: (id: string) => void; compact?: boolean; seed?: string }) {
    const [log, setLog] = useState<Msg[]>([{ me: false, t: "Hi, I'm Mohamed's portfolio AI. Ask about his skills, projects, internship or how to reach him. I answer only from facts he provided." }]);
    const [val, setVal] = useState(''); const [busy, setBusy] = useState(false);
    const box = useRef<HTMLDivElement>(null);
    useEffect(() => { const el = box.current; if (el) el.scrollTop = el.scrollHeight; }, [log, busy]);
    const ask = (q: string) => {
        if (!q.trim() || busy) return;
        const r = answer(q);
        setLog((l) => [...l, { me: true, t: q }]); setVal(''); setBusy(true);
        setTimeout(() => {
            let i = 0; setLog((l) => [...l, { me: false, t: '', go: r.id ? GO[r.id] : undefined }]);
            const id = setInterval(() => { i += 3; setLog((l) => { const c = l.slice(); c[c.length - 1] = { ...c[c.length - 1], t: r.text.slice(0, i) }; return c; }); if (i >= r.text.length) { clearInterval(id); setBusy(false); } }, 14);
        }, 350);
    };
    const first = useRef(true);
    useEffect(() => { if (seed && first.current) { first.current = false; ask(seed); } /* eslint-disable-next-line */ }, [seed]);
    const sug = compact ? facts.slice(0, 4) : facts.slice(0, 10);
    return <div className={`bn-chat${compact ? ' compact' : ''}`}>
        <div className="bn-msgs" ref={box} aria-live="polite">
            {log.map((m, i) => <div key={i} className={`bn-m ${m.me ? 'me' : 'bot'}`}>{m.t}{!m.me && m.go && m.t.length > 20 && onGo ? <button type="button" className="bn-go" onClick={() => onGo(m.go!)}>Jump to {GO_LABEL[m.go] || m.go} ↓</button> : null}</div>)}
            {busy && log[log.length - 1].me ? <div className="bn-m bot dots"><i /><i /><i /></div> : null}
        </div>
        <div className="bn-sug">{sug.map((f) => <button key={f.id} type="button" onClick={() => ask(f.q)}>{f.q}</button>)}</div>
        <form className="bn-in" onSubmit={(e) => { e.preventDefault(); ask(val); }}>
            <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask anything about Mohamed…" aria-label="Ask the portfolio AI" />
            <button type="submit" className="bn-btn dark">Ask</button>
        </form>
    </div>;
}

export type Cmd = { id: string; label: string; hint: string; run: () => void };
export function Palette({ cmds, onClose, onGo }: { cmds: Cmd[]; onClose: () => void; onGo: (id: string) => void }) {
    const ref = useRef<HTMLDialogElement>(null);
    const [q, setQ] = useState(''); const [sel, setSel] = useState(0);
    useEffect(() => { const d = ref.current; if (d && !d.open) { try { d.showModal(); } catch { d.setAttribute('open', ''); } } }, []);
    const s = q.trim().toLowerCase();
    const list = s ? cmds.filter((c) => (c.label + ' ' + c.hint).toLowerCase().includes(s)) : cmds;
    const ans = s.length > 2 ? answer(q) : null;
    const items = [...list.map((c) => ({ key: c.id, label: c.label, hint: c.hint, run: () => { onClose(); setTimeout(c.run, 60); } })), ...(s ? [{ key: 'ask', label: `Ask the AI: "${q}"`, hint: 'Enter', run: () => setShowAns(true) }] : [])];
    const [showAns, setShowAns] = useState(false);
    useEffect(() => { setSel(0); setShowAns(false); }, [q]);
    const key = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); setSel((x) => Math.min(items.length - 1, x + 1)); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((x) => Math.max(0, x - 1)); }
        else if (e.key === 'Enter') { e.preventDefault(); items[sel]?.run(); }
    };
    return <dialog ref={ref} className="bn-dlg bn-pal" aria-label="Command palette" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
        <div className="bn-palbox">
            <div className="bn-palin"><span aria-hidden="true">⌘K</span><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} placeholder="Type a question, or jump to a section…" aria-label="Command palette" /></div>
            {showAns && ans ? <div className="bn-palans"><p>{ans.text}</p>{ans.id && GO[ans.id] ? <button type="button" className="bn-go" onClick={() => { onClose(); setTimeout(() => onGo(GO[ans.id!]), 60); }}>Jump to {GO_LABEL[GO[ans.id]]} ↓</button> : null}</div> : null}
            <ul className="bn-pallist" role="listbox">{items.map((it, i) => <li key={it.key} role="option" aria-selected={i === sel}><button type="button" className={i === sel ? 'on' : ''} onMouseEnter={() => setSel(i)} onClick={it.run}><span>{it.label}</span><em>{it.hint}</em></button></li>)}</ul>
            <p className="bn-palnote">Arrow keys to move, Enter to run, Esc to close. Answers come from facts Mohamed provided, in your browser.</p>
        </div>
    </dialog>;
}
