import React, { useEffect, useMemo, useRef, useState } from 'react';

type Fact = { id: string; q: string; k: string[]; a: string };

export const facts: Fact[] = [
    { id: 'who', q: 'Who is Mohamed?', k: ['who', 'about', 'introduce', 'yourself', 'summary', 'mohamed', 'ashraf', 'person'], a: 'Mohamed Ashraf is a Data Analyst and Data Engineer Intern based in Cairo, Egypt. He turns messy data into clear decisions with Power BI, SQL, Python and Excel. He is in his final year of Computer Science and Mathematics at Menoufia University (expected 2027).' },
    { id: 'where', q: 'Where is he based?', k: ['where', 'based', 'location', 'live', 'city', 'country', 'cairo', 'egypt', 'relocate', 'remote'], a: 'He is based in Cairo, Egypt. His freelance work has been remote.' },
    { id: 'skills', q: 'What are his main skills?', k: ['skills', 'skill', 'tools', 'stack', 'technologies', 'know', 'good', 'expertise', 'tech'], a: 'Analytics: SQL, Python (Pandas, NumPy), Power BI, advanced Excel, Power Query, pivot tables. Engineering: ETL pipelines, data cleaning, transformation, modeling and validation. Working style: exploratory analysis, data storytelling and dashboard design.' },
    { id: 'sql', q: 'Does he know SQL?', k: ['sql', 'database', 'databases', 'query', 'queries', 'mysql', 'server'], a: 'SQL is part of his toolkit. He also designed the 58-table database behind SakanTolab. He is still deepening advanced SQL.' },
    { id: 'powerbi', q: 'What has he built in Power BI?', k: ['power', 'bi', 'powerbi', 'dashboard', 'dashboards', 'visual', 'report'], a: 'Power BI dashboards for the Olist e-commerce dataset, the Netflix catalog, and three freelance clients: Pain au Coeur (logistics), GlimmerGlow (promotion analytics) and Bread & Beyond (sales seasonality).' },
    { id: 'python', q: 'What about Python?', k: ['python', 'pandas', 'numpy', 'script', 'coding', 'programming', 'code'], a: 'He uses Python with Pandas and NumPy for data cleaning and analysis, and for ETL work in his DEPI internship. SakanTolab runs on a Python back end.' },
    { id: 'projects', q: 'What are his best projects?', k: ['project', 'projects', 'portfolio', 'work', 'built', 'featured', 'best', 'examples'], a: 'Featured: a 360 degree BI project on Olist e-commerce data and a global content analysis of Netflix. Freelance: Pain au Coeur, GlimmerGlow and Bread & Beyond. Beyond data: SakanTolab, a live student housing platform with a full case study on this page.' },
    { id: 'sakan', q: 'Tell me about SakanTolab', k: ['sakan', 'sakantolab', 'housing', 'student', 'marketplace', 'website', 'platform', 'product', 'app'], a: 'SakanTolab is a live student housing marketplace: book an apartment, a room or a single bed near a university. It has student, owner and admin dashboards, a map, price analytics, Arabic and English with right-to-left layout, and a 58-table database. Mohamed wrote the requirements and tested it; it was built with AI-assisted development. Listings are demo data.' },
    { id: 'depi', q: 'What is his DEPI internship?', k: ['depi', 'intern', 'internship', 'digital', 'pioneers', 'microsoft', 'experience', 'job', 'work', 'employer'], a: 'He took part in the Digital Egypt Pioneers Initiative (DEPI), the Microsoft Data Engineer track, as a Data Engineer Intern: building ETL pipelines and processing datasets with Python and SQL.' },
    { id: 'freelance', q: 'Does he freelance?', k: ['freelance', 'freelancer', 'clients', 'client', 'hire', 'hiring', 'paid', 'yard'], a: 'Yes. He works as a freelance data analyst through platforms like Freelance Yard, delivering dashboards and analytics for small businesses: bakeries, a salon and more.' },
    { id: 'certs', q: 'Which certificates does he have?', k: ['certificate', 'certificates', 'certification', 'certifications', 'nti', 'aws', 'course', 'courses', 'training'], a: 'NTI: Data Analysis Skills for the Freelance Professional. DEPI: Microsoft Data Engineer track. AWS Academy: Cloud Foundations (20 hours).' },
    { id: 'edu', q: 'What is his education?', k: ['education', 'degree', 'university', 'study', 'studies', 'graduate', 'graduation', 'college', 'menoufia', 'bachelor'], a: 'B.Sc. in Computer Science and Mathematics, Faculty of Science, Menoufia University. Expected graduation: 2027.' },
    { id: 'lang', q: 'Which languages does he speak?', k: ['language', 'languages', 'arabic', 'english', 'speak', 'bilingual'], a: 'Arabic (native) and English (professional).' },
    { id: 'channels', q: 'What else does he run?', k: ['channels', 'youtube', 'facebook', 'content', 'zone', 'football', 'history', 'pages', 'social'], a: 'He runs three content channels on a fixed daily schedule: the Zone 14 football page on Facebook, and two YouTube channels, Hena El Tareekh (Arabic history) and AI Unlocked. Early first-week numbers: about 6.4K Facebook views and 4K YouTube views.' },
    { id: 'contact', q: 'How can I contact him?', k: ['contact', 'email', 'reach', 'hire', 'whatsapp', 'phone', 'linkedin', 'github', 'message', 'talk'], a: 'Email m7mdmansor68@gmail.com, WhatsApp +20 103 315 8191, LinkedIn mohamed-ashraf68, GitHub MohamedAshraf68. The links are at the bottom of this page.' },
    { id: 'avail', q: 'Is he available for work?', k: ['available', 'availability', 'open', 'opportunities', 'looking', 'role', 'roles', 'start', 'full', 'part', 'time'], a: 'He is open to opportunities: entry-level Data Analyst or BI roles, internships and freelance projects, in Egypt or abroad.' },
];

const stop = new Set('a an the is are was of to in on for and or does do did he his him what who how can i you me about tell with has have it its be as at by from this that'.split(' '));
const tokens = (s: string) => s.toLowerCase().replace(/[^a-z0-9+# ]/g, ' ').split(/\s+/).filter((w) => w && !stop.has(w));

export function answer(q: string): { text: string; id: string | null } {
    const t = tokens(q); if (!t.length) return { text: '', id: null };
    let best: Fact | null = null, bs = 0;
    for (const f of facts) {
        let s = 0;
        for (const w of t) { if (f.k.includes(w)) s += 2; else if (f.k.some((k) => k.length > 3 && (k.startsWith(w) || w.startsWith(k)) && w.length > 3)) s += 1; }
        if (s > bs) { bs = s; best = f; }
    }
    if (!best || bs < 2) return { text: "I only answer from the facts Mohamed gave me, and I don't have that one. Try asking about his skills, projects, internship, certificates or how to contact him.", id: null };
    return { text: best.a, id: best.id };
}

export function Assistant() {
    const [log, setLog] = useState<{ me: boolean; t: string }[]>([{ me: false, t: "Hi! I'm Mohamed's portfolio assistant. Ask me anything about his skills, projects or experience. I only answer from facts he provided." }]);
    const [val, setVal] = useState(''); const [busy, setBusy] = useState(false);
    const end = useRef<HTMLDivElement>(null);
    useEffect(() => { const el = end.current; if (el && el.parentElement) el.parentElement.scrollTop = el.parentElement.scrollHeight; }, [log, busy]);
    const ask = (q: string) => {
        if (!q.trim() || busy) return;
        setLog((l) => [...l, { me: true, t: q }]); setVal(''); setBusy(true);
        const a = answer(q).text;
        setTimeout(() => {
            let i = 0; setLog((l) => [...l, { me: false, t: '' }]);
            const id = setInterval(() => { i += 3; setLog((l) => { const c = l.slice(); c[c.length - 1] = { me: false, t: a.slice(0, i) }; return c; }); if (i >= a.length) { clearInterval(id); setBusy(false); } }, 16);
        }, 450);
    };
    return <div className="lab-chat">
        <div className="lab-msgs">{log.map((m, i) => <div key={i} className={`lab-m ${m.me ? 'me' : 'bot'}`}>{m.t}</div>)}{busy && log[log.length - 1].me ? <div className="lab-m bot dots"><i /><i /><i /></div> : null}<div ref={end} /></div>
        <div className="lab-sug">{facts.slice(0, 8).map((f) => <button key={f.id} type="button" onClick={() => ask(f.q)}>{f.q}</button>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); ask(val); }} className="lab-in"><input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask about skills, projects, experience…" aria-label="Ask a question" /><button type="submit" className="bn-btn dark">Ask</button></form>
        <p className="lab-note">Runs in your browser. Nothing you type is sent anywhere.</p>
    </div>;
}

// ---- Ask my data (sample dataset) ----
export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
export const cats = ['Bread', 'Pastry', 'Drinks'];
export const base: Record<string, number[]> = { Bread: [42, 45, 51, 58, 63, 71], Pastry: [30, 28, 35, 40, 38, 52], Drinks: [18, 22, 25, 24, 33, 36] };
const sample = months.flatMap((m, i) => cats.map((c) => ({ m, c, v: base[c][i] })));
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

export function askData(q: string): { text: string; bars: [string, number][] } {
    const s = q.toLowerCase();
    const mo = months.filter((m) => s.includes(m.toLowerCase()));
    const ct = cats.filter((c) => s.includes(c.toLowerCase()));
    const rows = sample.filter((r) => (!mo.length || mo.includes(r.m)) && (!ct.length || ct.includes(r.c)));
    const scope = [ct.join(' + '), mo.join(' + ')].filter(Boolean).join(', ') || 'all categories, Jan to Jun';
    const byCat = cats.map((c) => [c, sum(rows.filter((r) => r.c === c).map((r) => r.v))] as [string, number]).filter((x) => x[1] > 0);
    const byMon = months.map((m) => [m, sum(rows.filter((r) => r.m === m).map((r) => r.v))] as [string, number]).filter((x) => x[1] > 0);
    if (/trend|growth|grow|over time|month/.test(s) && !/best|top|worst|lowest|highest/.test(s)) {
        const f = byMon[0], l = byMon[byMon.length - 1];
        return { text: `Sales by month (${scope}): from ${f[1]}K in ${f[0]} to ${l[1]}K in ${l[0]}, a change of ${Math.round(((l[1] - f[1]) / f[1]) * 100)}%.`, bars: byMon };
    }
    if (/lowest|worst|least|smallest|min/.test(s)) {
        const src = /categor|product|item|type/.test(s) || ct.length === 0 && mo.length ? byCat : byMon; const m = src.reduce((a, b) => (b[1] < a[1] ? b : a));
        return { text: `Lowest: ${m[0]} with ${m[1]}K (${scope}).`, bars: src };
    }
    if (/best|top|highest|most|biggest|max|peak/.test(s)) {
        const src = /month|peak|when/.test(s) ? byMon : byCat; const m = src.reduce((a, b) => (b[1] > a[1] ? b : a));
        return { text: `Highest: ${m[0]} with ${m[1]}K (${scope}).`, bars: src };
    }
    if (/average|avg|mean/.test(s)) { const t = sum(byMon.map((x) => x[1])); return { text: `Average per month (${scope}): ${(t / byMon.length).toFixed(1)}K.`, bars: byMon }; }
    if (/categor|product|split|breakdown|by type|share/.test(s)) { const t = sum(byCat.map((x) => x[1])); return { text: `Breakdown (${scope}): ${byCat.map((x) => `${x[0]} ${Math.round((x[1] / t) * 100)}%`).join(', ')}.`, bars: byCat }; }
    const t = sum(rows.map((r) => r.v));
    return { text: `Total sales (${scope}): ${t}K.`, bars: ct.length === 1 || !mo.length ? byCat : byMon };
}

export function DataDemo() {
    const [q, setQ] = useState('Which category sells the most?');
    const res = useMemo(() => askData(q), [q]);
    const mx = Math.max(...res.bars.map((b) => b[1]));
    const ex = ['What are total sales?', 'Show the monthly trend', 'Which category sells the most?', 'Which month is the lowest?', 'Pastry sales in May', 'Average per month'];
    return <div className="lab-data">
        <div className="lab-warn">Demo dataset: made-up monthly sales for a fictional bakery (Jan to Jun, three categories, in thousands). It shows how I query data. It is not client data.</div>
        <div className="lab-sug">{ex.map((e) => <button key={e} type="button" onClick={() => setQ(e)}>{e}</button>)}</div>
        <form onSubmit={(e) => e.preventDefault()} className="lab-in"><input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Ask the data" /></form>
        <div className="lab-ans"><p>{res.text}</p>
            <div className="lab-bars">{res.bars.map(([k, v]) => <div key={k} className="lab-bar"><span>{k}</span><div><i style={{ width: `${(v / mx) * 100}%` }} /></div><b>{v}K</b></div>)}</div>
        </div>
        <p className="lab-note">The answer is computed live from the table with simple rules, not guessed.</p>
    </div>;
}

// ---- Job match ----
export const dict: [string, string[]][] = [['SQL', ['sql', 'mysql', 'sql server', 't-sql', 'postgres']], ['Python', ['python']], ['Pandas', ['pandas']], ['NumPy', ['numpy']], ['Power BI', ['power bi', 'powerbi']], ['Excel', ['excel', 'spreadsheet']], ['Power Query', ['power query']], ['Pivot tables', ['pivot']], ['ETL', ['etl', 'pipeline']], ['Data cleaning', ['data cleaning', 'cleansing', 'data preparation', 'wrangling']], ['Data modeling', ['data model', 'modeling', 'modelling', 'star schema']], ['Data validation', ['validation', 'data quality']], ['Dashboards', ['dashboard', 'reporting', 'reports']], ['EDA', ['exploratory', 'eda']], ['Storytelling', ['storytelling', 'stakeholder', 'communication', 'presentation']], ['Statistics', ['statistic', 'a/b test', 'hypothesis']], ['Tableau', ['tableau']], ['AWS', ['aws', 'cloud']], ['R', [' r ', 'r programming']], ['Spark', ['spark', 'hadoop', 'big data']]];
export const mine = new Set(['SQL', 'Python', 'Pandas', 'NumPy', 'Power BI', 'Excel', 'Power Query', 'Pivot tables', 'ETL', 'Data cleaning', 'Data modeling', 'Data validation', 'Dashboards', 'EDA', 'Storytelling', 'Statistics', 'AWS']);
export function matchJob(text: string) {
    const t = ` ${text.toLowerCase()} `;
    const found = dict.filter(([, syn]) => syn.some((s) => t.includes(s))).map(([n]) => n);
    const have = found.filter((n) => mine.has(n)); const gap = found.filter((n) => !mine.has(n));
    return { found, have, gap, score: found.length ? Math.round((have.length / found.length) * 100) : 0 };
}
export function JobMatch() {
    const [t, setT] = useState('');
    const r = useMemo(() => matchJob(t), [t]);
    return <div className="lab-job">
        <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} placeholder="Paste a job description here. I will compare it with Mohamed's listed skills." aria-label="Job description" />
        {t.trim() ? (r.found.length ? <div className="lab-ans">
            <div className="lab-score"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="9" /><circle cx="40" cy="40" r="32" fill="none" stroke="url(#js)" strokeWidth="9" strokeLinecap="round" strokeDasharray="201" strokeDashoffset={201 - (201 * r.score) / 100} transform="rotate(-90 40 40)" style={{ transition: 'stroke-dashoffset .8s' }} /><defs><linearGradient id="js"><stop offset="0" stopColor="#7c5cff" /><stop offset="1" stopColor="#35e0b4" /></linearGradient></defs></svg><b>{r.score}%</b></div>
            <div><p><strong>Skill match:</strong> {r.have.length} of {r.found.length} skills in this posting are on Mohamed's list.</p>
                <div className="bn-chips">{r.have.map((s) => <span key={s} className="ok">{s}</span>)}{r.gap.map((s) => <span key={s} className="no">{s} (not listed)</span>)}</div></div>
        </div> : <p className="lab-note">I did not recognise data skills in that text. Try the full posting.</p>) : null}
        <p className="lab-note">Compares keywords only. It does not judge fit beyond listed skills, and nothing is sent anywhere.</p>
    </div>;
}

export function Voice() {
    const [on, setOn] = useState(false);
    const ok = typeof window !== 'undefined' && 'speechSynthesis' in window;
    const go = () => {
        if (!ok) return;
        if (on) { window.speechSynthesis.cancel(); setOn(false); return; }
        const u = new SpeechSynthesisUtterance("Hi, I'm Mohamed Ashraf, a data analyst and data engineer intern from Cairo. I turn messy data into decisions that matter. Welcome to my portfolio.");
        u.lang = 'en-US'; u.rate = 0.98; u.onend = () => setOn(false); u.onerror = () => setOn(false);
        setOn(true); window.speechSynthesis.speak(u);
    };
    if (!ok) return null;
    return <button type="button" className={`bn-btn lab-voice${on ? ' on' : ''}`} onClick={go}><span className="lab-wave"><i /><i /><i /><i /></span>{on ? 'Stop' : 'Hear a greeting'}</button>;
}
