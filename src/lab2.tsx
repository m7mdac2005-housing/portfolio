import React, { useMemo, useState } from 'react';
import { months, cats, base, matchJob } from './lab';

const pal: Record<string, string> = { Bread: '#7c5cff', Pastry: '#ff4fa3', Drinks: '#35e0b4', All: '#7c5cff' };

export function DashBuilder() {
    const [cat, setCat] = useState('All');
    const [kind, setKind] = useState<'bars' | 'line' | 'donut'>('bars');
    const series = useMemo(() => months.map((m, i) => cats.filter((c) => cat === 'All' || c === cat).reduce((a, c) => a + base[c][i], 0)), [cat]);
    const total = series.reduce((a, b) => a + b, 0);
    const avg = total / series.length;
    const best = series.indexOf(Math.max(...series));
    const growth = Math.round(((series[series.length - 1] - series[0]) / series[0]) * 100);
    const mx = Math.max(...series);
    const W = 300, H = 120;
    const pts = series.map((v, i) => [10 + (i * (W - 20)) / (series.length - 1), H - 10 - (v / mx) * (H - 24)]);
    const catTotals = cats.map((c) => base[c].reduce((a, b) => a + b, 0));
    const ct = catTotals.reduce((a, b) => a + b, 0);
    let off = 0;
    return <div className="lab-dash">
        <div className="lab-warn">Demo dataset: made-up monthly sales for a fictional bakery. Build a small dashboard from it.</div>
        <div className="lab-ctl">
            <div className="lab-seg" role="group" aria-label="Category">{['All', ...cats].map((c) => <button key={c} type="button" className={cat === c ? 'on' : ''} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}</div>
            <div className="lab-seg" role="group" aria-label="Chart type">{(['bars', 'line', 'donut'] as const).map((k) => <button key={k} type="button" className={kind === k ? 'on' : ''} aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}</div>
        </div>
        <div className="lab-kpis">
            <div><span>Total</span><b>{total}K</b></div>
            <div><span>Monthly average</span><b>{avg.toFixed(1)}K</b></div>
            <div><span>Best month</span><b>{months[best]}</b></div>
            <div><span>Jan to Jun</span><b>{growth >= 0 ? '+' : ''}{growth}%</b></div>
        </div>
        <div className="lab-chart" role="img" aria-label={`${kind} chart of monthly sales for ${cat}`}>
            {kind === 'bars' ? <div className="lab-cb">{series.map((v, i) => <div key={i}><i style={{ height: `${(v / mx) * 100}%`, background: `linear-gradient(${pal[cat]}, #4f7bff)` }} /><span>{months[i]}</span></div>)}</div> : null}
            {kind === 'line' ? <svg viewBox={`0 0 ${W} ${H + 16}`} className="lab-line"><polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={pal[cat]} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />{pts.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r="4" fill={pal[cat]} /><text x={p[0]} y={H + 12} textAnchor="middle" fontSize="10" fill="currentColor">{months[i]}</text></g>)}</svg> : null}
            {kind === 'donut' ? <div className="lab-donut"><svg viewBox="0 0 100 100">{cats.map((c, i) => { const f = catTotals[i] / ct; const el = <circle key={c} cx="50" cy="50" r="36" fill="none" stroke={pal[c]} strokeWidth="14" strokeDasharray={`${f * 226.2} 226.2`} strokeDashoffset={-off * 226.2} transform="rotate(-90 50 50)" />; off += f; return el; })}</svg><ul>{cats.map((c, i) => <li key={c}><i style={{ background: pal[c] }} />{c} {Math.round((catTotals[i] / ct) * 100)}%</li>)}</ul></div> : null}
        </div>
        <p className="lab-note">All numbers are computed live from the table. The donut always shows the split of all three categories.</p>
    </div>;
}

export function Pitch() {
    const [t, setT] = useState('');
    const r = useMemo(() => matchJob(t), [t]);
    const [copied, setCopied] = useState(false);
    const text = r.have.length ? `Hello, I'm Mohamed Ashraf, a Data Analyst and Data Engineer Intern from Cairo. Your posting mentions ${r.found.join(', ')}. I work with ${r.have.join(', ')}, and I built SakanTolab, a live student-housing platform with a 58-table database. I would be glad to talk about how I can help.${r.gap.length ? ` I am still building experience with ${r.gap.join(', ')}.` : ''}` : '';
    return <div className="lab-job">
        <textarea value={t} onChange={(e) => { setT(e.target.value); setCopied(false); }} rows={5} placeholder="Paste a job description. I will draft a short intro message using only skills Mohamed lists." aria-label="Job description for the intro message" />
        {text ? <div className="lab-ans"><p>{text}</p></div> : t.trim() ? <p className="lab-note">I did not recognise data skills in that text.</p> : null}
        <p className="lab-note">A template filled with matched keywords. It never claims a skill that is not on his list, and nothing is sent anywhere.</p>
    </div>;
}
