import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Scene3D } from './Scene3D';
import { C, projMeta, Lang } from './content';
import { shots, features, archNodes, security, story } from './story';
import { DataDemo, JobMatch, Voice } from './lab';
import { DashBuilder, Pitch } from './lab2';
import { AssistantBox, Palette, Cmd, jump } from './ai';

const MAIL = 'm7mdmansor68@gmail.com';

function Counter({ to, suffix = '', dec = 0 }: { to: number; suffix?: string; dec?: number }) {
    const ref = useRef<HTMLSpanElement>(null); const [v, setV] = useState(to);
    useEffect(() => {
        const el = ref.current; if (!el) return; setV(0);
        const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now(); const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1400); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }, { threshold: 0.3 });
        io.observe(el); return () => io.disconnect();
    }, [to]);
    return <span ref={ref}>{v.toFixed(dec)}{suffix}</span>;
}

function Typer({ lines }: { lines: string[] }) {
    const [i, setI] = useState(0); const [txt, setTxt] = useState(''); const [del, setDel] = useState(false);
    useEffect(() => {
        const full = lines[i % lines.length];
        const t = setTimeout(() => {
            if (!del) { setTxt(full.slice(0, txt.length + 1)); if (txt.length + 1 === full.length) setTimeout(() => setDel(true), 1200); }
            else { setTxt(full.slice(0, txt.length - 1)); if (txt.length - 1 === 0) { setDel(false); setI(i + 1); } }
        }, del ? 22 : 48);
        return () => clearTimeout(t);
    }, [txt, del, i, lines]);
    return <span className="bn-typer">{txt}<i className="bn-caret" /></span>;
}

function Tile({ children, cls = '', tilt = false, id }: { children: React.ReactNode; cls?: string; tilt?: boolean; id?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const mv = (e: React.MouseEvent) => { if (!tilt) return; const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`; };
    return <div id={id} ref={ref} className={`bn-t bn-rv ${cls}`} onMouseMove={mv} onMouseLeave={() => { if (ref.current) ref.current.style.transform = ''; }}>{children}</div>;
}

function Clock() {
    const [t, setT] = useState('');
    useEffect(() => { const f = () => setT(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' }).format(new Date())); f(); const id = setInterval(f, 15000); return () => clearInterval(id); }, []);
    return <b className="bn-clock">{t || '--:--'}</b>;
}

function Rotator() {
    const [i, setI] = useState(0); const list = [shots[0], shots[4], shots[5], shots[7]];
    useEffect(() => { const id = setInterval(() => setI((x) => (x + 1) % list.length), 3200); return () => clearInterval(id); }, [list.length]);
    const s = list[i];
    return <div className="bn-rot"><img key={s.k} src={s.img} alt={`SakanTolab ${s.k} screen`} /><span>{s.role} · {s.k}</span></div>;
}

const tools = ['Power BI', 'SQL', 'Python', 'Excel', 'ETL', 'Data modeling'];
const works: { n: string; k: string; tools: number[] }[] = [
    { n: 'Olist 360 BI', k: 'p', tools: [0, 1, 2] }, { n: 'Netflix analysis', k: 'p', tools: [0, 5] }, { n: 'Pain au Coeur', k: 'p', tools: [0, 3] }, { n: 'GlimmerGlow', k: 'p', tools: [0, 3] }, { n: 'Bread & Beyond', k: 'p', tools: [0, 3] },
    { n: 'SakanTolab', k: 'p', tools: [1, 2, 5] }, { n: 'DEPI internship', k: 'w', tools: [4, 2, 1] },
];

function Graph({ T }: { T: (a: string, b: string) => string }) {
    const [sel, setSel] = useState<{ t: 'tool' | 'work'; i: number } | null>({ t: 'tool', i: 0 });
    const W = 360, H = 400, tx = 70, wx = 262;
    const ty = (i: number) => 40 + i * 64, wy = (i: number) => 30 + i * 56;
    const active = (ti: number, wi: number) => !sel || (sel.t === 'tool' ? sel.i === ti : sel.i === wi);
    const relW = sel ? (sel.t === 'tool' ? works.map((w, i) => (w.tools.includes(sel.i) ? i : -1)).filter((i) => i >= 0) : [sel.i]) : [];
    const relT = sel ? (sel.t === 'work' ? works[sel.i].tools : [sel.i]) : [];
    return <div className="bn-graph">
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={T('Skills and the work that uses them', 'المهارات والأعمال التي تستخدمها')}>
            {works.map((w, wi) => w.tools.map((ti) => <path key={`${wi}-${ti}`} d={`M${tx + 36} ${ty(ti)} C ${tx + 120} ${ty(ti)}, ${wx - 120} ${wy(wi)}, ${wx - 46} ${wy(wi)}`} className={active(ti, wi) ? 'on' : ''} fill="none" />))}
            {tools.map((t, i) => <g key={t} className={`bn-gn${sel?.t === 'tool' && sel.i === i ? ' sel' : relT.includes(i) ? ' rel' : ''}`} onClick={() => setSel({ t: 'tool', i })} tabIndex={0} role="button" aria-label={t} onKeyDown={(e) => { if (e.key === 'Enter') setSel({ t: 'tool', i }); }}><rect x={tx - 56} y={ty(i) - 17} width="112" height="34" rx="17" /><text x={tx} y={ty(i) + 5} textAnchor="middle">{t}</text></g>)}
            {works.map((w, i) => <g key={w.n} className={`bn-gn w${sel?.t === 'work' && sel.i === i ? ' sel' : relW.includes(i) ? ' rel' : ''}`} onClick={() => setSel({ t: 'work', i })} tabIndex={0} role="button" aria-label={w.n} onKeyDown={(e) => { if (e.key === 'Enter') setSel({ t: 'work', i }); }}><rect x={wx - 74} y={wy(i) - 17} width="148" height="34" rx="12" /><text x={wx} y={wy(i) + 5} textAnchor="middle">{w.n}</text></g>)}
        </svg>
        <div className="bn-gside"><p className="bn-k">{T('Tap a skill or a project', 'اضغط على مهارة أو مشروع')}</p>
            {sel ? sel.t === 'tool' ? <><h4>{tools[sel.i]}</h4><p>{T('Used in', 'مستخدم في')}: {relW.map((i) => works[i].n).join(', ')}</p></> : <><h4>{works[sel.i].n}</h4><p>{T('Skills used', 'المهارات المستخدمة')}: {works[sel.i].tools.map((i) => tools[i]).join(', ')}</p></> : null}
            <p className="bn-small">{T('Links come from the project descriptions on this page.', 'الروابط مأخوذة من وصف المشاريع في هذه الصفحة.')}</p></div>
    </div>;
}

function Gallery() {
    const [i, setI] = useState(0); const s = shots[i];
    return <div className="bn-gal">
        <div className="bn-chips scroll" role="tablist">{shots.map((x, n) => <button key={x.k} type="button" role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => setI(n)}>{x.role} · {x.k}</button>)}</div>
        <div className="bn-browser"><div className="bn-bchrome"><i /><i /><i /><span>sakantolab.pythonanywhere.com</span></div><img key={s.k} src={s.img} alt={`${s.k} screen of SakanTolab`} /></div>
        <p className="bn-small">{s.cap}</p>
    </div>;
}

function Modal({ children, onClose, label, close }: { children: React.ReactNode; onClose: () => void; label: string; close: string }) {
    const ref = useRef<HTMLDialogElement>(null);
    useEffect(() => { const d = ref.current; if (d && !d.open) { try { d.showModal(); } catch { d.setAttribute('open', ''); } } }, []);
    return <dialog ref={ref} className="bn-dlg" aria-label={label} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
        <div className="bn-mbox"><button type="button" className="bn-x" onClick={onClose} aria-label={close}>×</button>{children}</div></dialog>;
}

function Contact({ c }: { c: typeof C.en }) {
    const [n, setN] = useState(''); const [e, setE] = useState(''); const [m, setM] = useState('');
    const body = `${m}\n\n${n}${e ? ` (${e})` : ''}`;
    const ar = c.dir === 'rtl'; const [st, setSt] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
    const send = async () => {
        if (!m.trim() || (e && !/^\S+@\S+\.\S+$/.test(e))) { setSt('err'); return; }
        setSt('sending');
        try { const r = await fetch(`https://formsubmit.co/ajax/${MAIL}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: n || 'Portfolio visitor', email: e || 'no-reply@example.com', message: m, _subject: 'Portfolio message' + (n ? ` from ${n}` : ''), _captcha: 'false', _template: 'table' }) }); setSt(r.ok ? 'ok' : 'err'); if (r.ok) { setM(''); } } catch { setSt('err'); }
    };
    return <div className="bn-form">
        <label>{c.fName}<input value={n} onChange={(x) => setN(x.target.value)} autoComplete="name" /></label>
        <label>{c.fEmail}<input value={e} onChange={(x) => setE(x.target.value)} type="email" autoComplete="email" /></label>
        <label className="wide">{c.fMsg}<textarea value={m} onChange={(x) => setM(x.target.value)} rows={3} /></label>
        <div className="wide bn-row"><button type="button" className="bn-btn dark" onClick={send} disabled={st === 'sending'}>{st === 'sending' ? (ar ? 'جاري الإرسال…' : 'Sending…') : (ar ? 'إرسال الرسالة' : 'Send message')}</button><a className="bn-btn" href={`mailto:${MAIL}?subject=${encodeURIComponent('Portfolio message' + (n ? ` from ${n}` : ''))}&body=${encodeURIComponent(body)}`}>{c.fMail}</a><a className="bn-btn" href={`https://wa.me/201033158191?text=${encodeURIComponent(body)}`} target="_blank" rel="noreferrer">{c.fWa}</a></div>
        <p className="bn-small wide" role="status" aria-live="polite">{st === 'ok' ? (ar ? 'تم الإرسال. شكرًا لك.' : 'Sent. Thank you, Mohamed will reply by email.') : st === 'err' ? (ar ? 'لم يتم الإرسال. اكتب رسالة وبريدًا صحيحًا أو استخدم زر البريد أو واتساب.' : 'Not sent. Add a message and a valid email, or use the email or WhatsApp buttons.') : (ar ? 'الرسالة تصل إلى بريد محمد. يمكنك أيضًا استخدام البريد أو واتساب.' : 'Your message goes to Mohamed by email. You can also use the email or WhatsApp buttons.')}</p>
    </div>;
}


function Intro({ onDone }: { onDone: () => void }) {
    const ref = useRef<HTMLDialogElement>(null);
    const [step, setStep] = useState(0);
    const lines = ['> boot mohamed.portfolio', '> loading 5 data projects ........ ok', '> connecting 58-table database ... ok', '> waking the AI assistant ........ online'];
    useEffect(() => { const d = ref.current; if (d && !d.open) { try { d.showModal(); } catch { d.setAttribute('open', ''); } } }, []);
    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { onDone(); return; }
        const ts = [350, 800, 1250, 1700, 2300].map((t, i) => setTimeout(() => setStep(i + 1), t));
        const end = setTimeout(onDone, 5200);
        const key = () => onDone();
        window.addEventListener('keydown', key);
        return () => { ts.forEach(clearTimeout); clearTimeout(end); window.removeEventListener('keydown', key); };
    }, [onDone]);
    return <dialog ref={ref} className="bn-intro-dlg" aria-label="Intro" onCancel={(e) => { e.preventDefault(); onDone(); }}>
        <div className="bn-intro-in" onClick={onDone}>
            <div className="bn-boot" aria-hidden="true">{lines.slice(0, Math.min(step, 4)).map((l) => <p key={l}>{l}</p>)}</div>
            <div className="bn-ibar" aria-hidden="true"><i style={{ width: `${Math.min(100, step * 22)}%` }} /></div>
            {step >= 5 ? <div className="bn-hook"><h2>Messy data in.<br /><span>Decisions out.</span></h2><p>Hi, I'm Mohamed. Meet my AI, then my work.</p></div> : null}
            <div className="bn-introbtns"><button type="button" className="bn-btn lime" onClick={onDone} autoFocus>{step >= 5 ? 'Enter ↵' : 'Skip →'}</button></div>
        </div>
    </dialog>;
}

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export function App() {
    const [lang, setLang] = useState<Lang>('en');
    const [dark, setDark] = useState(false);
    const [style, setStyle] = useState<string>(() => { const q = new URLSearchParams(location.search).get('style'); return q && ['3d', 'glass', 'cinema', 'bento'].includes(q) ? q : '3d'; });
    useEffect(() => { document.documentElement.dataset.theme = style; if (style !== 'bento') setDark(true); }, [style]);
    const [js, setJs] = useState(false);
    const [intro, setIntro] = useState(true);
    const endIntro = React.useCallback(() => setIntro(false), []);
    const [pal, setPal] = useState(false);
    const [chat, setChat] = useState(false);
    const [seed, setSeed] = useState<string | undefined>();
    const [cv, setCv] = useState(false);
    const [openP, setOpenP] = useState<number | null>(null);
    const [q, setQ] = useState(''); const [tool, setTool] = useState('All'); const [kind, setKind] = useState('All'); const [sort, setSort] = useState('n');
    const [chap, setChap] = useState(0);
    const [tl, setTl] = useState('All');
    const [post, setPost] = useState<number | null>(0);
    const [toast, setToast] = useState('');
    const rootRef = useRef<HTMLDivElement>(null);
    const c = C[lang]; const ar = lang === 'ar'; const T = (a: string, b: string) => (ar ? b : a);
    const name = ar ? 'محمد أشرف' : 'Mohamed Ashraf';

    useEffect(() => { setJs(true); }, []);
    useEffect(() => { document.documentElement.classList.toggle('bn-dk', dark); document.documentElement.lang = lang; document.documentElement.dir = c.dir; }, [dark, lang, c.dir]);
    useEffect(() => {
        const root = rootRef.current; if (!root || !js) return;
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: 0.08 });
        root.querySelectorAll('.bn-rv').forEach((el) => io.observe(el)); return () => io.disconnect();
    });
    useEffect(() => {
        let pos = 0;
        const k = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal(true); return; }
            if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
            const key = e.key.length === 1 ? e.key.toLowerCase() : e.key; pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
            if (pos === KONAMI.length) { pos = 0; setToast('Konami code unlocked. Fun fact: every chart here is real work or labelled sample data.'); setTimeout(() => setToast(''), 4500); }
        };
        window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
    }, []);

    const go = (id: string) => { setPal(false); setChat(false); setTimeout(() => jump(id), 80); };
    const cmds: Cmd[] = useMemo(() => [
        ...c.nav.map(([id, l]) => ({ id: 'go-' + id, label: `${T('Go to', 'اذهب إلى')} ${l}`, hint: T('Jump', 'انتقال'), run: () => jump(id) })),
        { id: 'ai', label: T('Open the AI assistant', 'افتح المساعد الذكي'), hint: T('Chat', 'محادثة'), run: () => { setSeed(undefined); setChat(true); } },
        { id: 'cv', label: T('View CV', 'عرض السيرة الذاتية'), hint: T('Open', 'فتح'), run: () => setCv(true) },
        { id: 'theme', label: dark ? T('Switch to light theme', 'التبديل إلى الوضع الفاتح') : T('Switch to dark theme', 'التبديل إلى الوضع الداكن'), hint: T('Theme', 'المظهر'), run: () => setDark((d) => !d) },
        { id: 'lang', label: ar ? 'Switch to English' : 'التبديل إلى العربية', hint: T('Language', 'اللغة'), run: () => setLang(ar ? 'en' : 'ar') },
        { id: 'mail', label: T('Email Mohamed', 'راسل محمد'), hint: MAIL, run: () => { window.location.href = `mailto:${MAIL}`; } },
    ], [c, dark, ar]); // eslint-disable-line

    const list = c.projects.map((p, i) => ({ ...p, ...projMeta[i], i, kind: i < 2 ? 'Featured' : 'Freelance' }))
        .filter((p) => (tool === 'All' || p.tools.includes(tool)) && (kind === 'All' || p.kind === kind) && (!q.trim() || (p.name + ' ' + p.text + ' ' + p.tools.join(' ')).toLowerCase().includes(q.trim().toLowerCase())))
        .sort((a, b) => (sort === 'az' ? a.name.localeCompare(b.name) : a.i - b.i));
    const cur = openP !== null ? { ...c.projects[openP], ...projMeta[openP] } : null;
    const kinds: Record<string, string> = { NTI: 'Training', DEPI: 'Work', 'Freelance data analyst': 'Work', 'AWS Academy': 'Training', Graduation: 'Education', 'محلل بيانات حر': 'Work', 'التخرج': 'Education' };
    const tlList = c.path.map((p, i) => ({ ...p, kind: i === 0 || i === 3 ? 'Training' : i === 4 ? 'Education' : 'Work' })).filter((p) => tl === 'All' || p.kind === tl);
    const chapters = [T('Goal', 'الهدف'), T('Screens', 'الشاشات'), T('Build', 'البناء'), T('Test', 'الاختبار'), T('Secure', 'الأمان'), T('Next', 'التالي')];
    const tlMap: Record<string, string> = { All: T('All', 'الكل'), Work: T('Work', 'عمل'), Training: T('Training', 'تدريب'), Education: T('Education', 'تعليم') };
    void kinds;

    return <div ref={rootRef} className={`bn${js ? ' js' : ''}`} dir={c.dir} lang={lang}>
        {js && intro ? <Intro onDone={endIntro} /> : null}
        {js && (style === '3d' || style === 'cinema') ? <Scene3D theme={style} /> : null}
        <a className="bn-skip" href="#lab">{c.skip}</a>
        <header className="bn-top">
            <a className="bn-logo" href="#top"><span>MA</span>{name}</a>
            <button type="button" className="bn-kbar" onClick={() => setPal(true)} aria-label={T('Open command palette', 'افتح قائمة الأوامر')}><span>{T('Ask or jump to…', 'اسأل أو انتقل إلى…')}</span><kbd>Ctrl K</kbd></button>
            <div className="bn-ctl">
                <button type="button" className="bn-ib wide" onClick={() => { const o = ['3d', 'glass', 'cinema', 'bento']; setStyle(o[(o.indexOf(style) + 1) % 4]); }} aria-label={T('Change visual style', 'غيّر الستايل')} title={T('Change visual style', 'غيّر الستايل')}>{({ '3d': '3D', glass: 'Glass', cinema: 'Cinema', bento: 'Bento' } as any)[style]}</button>
                <button type="button" className="bn-ib" onClick={() => setDark(!dark)} aria-label={dark ? c.themeD : c.themeL} title={dark ? c.themeD : c.themeL}>{dark ? '☀' : '☾'}</button>
                <button type="button" className="bn-ib wide" onClick={() => setLang(ar ? 'en' : 'ar')} lang={ar ? 'en' : 'ar'}>{c.toggleLang}</button>
            </div>
        </header>

        <main id="top">
            <section className="bn-grid hero" aria-label="Intro">
                <Tile cls="s7 r2 c0 hero-main">
                    <p className="bn-pill"><i />{c.badge}</p>
                    <h1>{name}</h1>
                    <p className="bn-role">{c.sub}</p>
                    <p className="bn-line">{c.build} <Typer lines={c.roles} key={lang} /></p>
                    <div className="bn-row"><button type="button" className="bn-btn dark" onClick={() => { setSeed(undefined); setChat(true); }}>✦ {T('Ask my AI', 'اسأل مساعدي الذكي')}</button><a className="bn-btn" href="#projects">{c.viewProjects}</a><button type="button" className="bn-btn" onClick={() => setCv(true)}>{c.cv}</button><Voice /></div>
                </Tile>
                <Tile cls="s5 r2 c1 ai-tile" id="ask">
                    <p className="bn-k">✦ {T('Live AI assistant', 'مساعد ذكي مباشر')}</p>
                    <AssistantBox compact onGo={go} />
                </Tile>
                <Tile cls="s3 c2" tilt><p className="bn-k">{T('Live stats', 'أرقام مباشرة')}</p><div className="bn-stats"><div><b><Counter to={5} /></b><span>{c.stats[0]}</span></div><div><b><Counter to={58} /></b><span>{c.stats[1]}</span></div></div></Tile>
                <Tile cls="s4 c3" tilt><p className="bn-k">{T('Cairo, Egypt', 'القاهرة، مصر')}</p><Clock /><span className="bn-small">{T('local time now', 'الوقت المحلي الآن')}</span><p className="bn-pill sm"><i />{c.badge}</p></Tile>
                <Tile cls="s5 c4"><p className="bn-k">{T('Live product', 'منتج حي')}: SakanTolab</p><Rotator /><a className="bn-lnk" href="#work" onClick={(e) => { e.preventDefault(); jump('work'); }}>{T('Read the case study', 'اقرأ دراسة الحالة')} →</a></Tile>
            </section>

            <section id="lab" className="bn-sec">
                <p className="bn-eye">✦ {c.labEye}</p>
                <h2>{T('AI studio: four live demos, no clicks to start', 'مختبر الذكاء: أربعة عروض حية بلا نقرات للبدء')}</h2>
                <p className="bn-intro">{c.labIntro}</p>
                <div className="bn-grid" dir="ltr" lang="en">
                    <Tile cls="s6 c1"><h3>1 · Ask the data</h3><DataDemo /></Tile>
                    <Tile cls="s6 c2"><h3>2 · Dashboard builder</h3><DashBuilder /></Tile>
                    <Tile cls="s6 c3"><h3>3 · Job match</h3><JobMatch /></Tile>
                    <Tile cls="s6 c4"><h3>4 · Intro writer</h3><Pitch /></Tile>
                </div>
            </section>

            <section id="projects" className="bn-sec">
                <p className="bn-eye">{c.projEye}</p>
                <h2>{T('Project explorer', 'مستكشف المشاريع')}</h2>
                <div className="bn-tools">
                    <input className="bn-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={T('Search projects, tools, topics…', 'ابحث في المشاريع والأدوات…')} aria-label={T('Search projects', 'ابحث في المشاريع')} />
                    <div className="bn-chips">{['All', 'Power BI', 'SQL', 'Python', 'Excel'].map((x) => <button key={x} type="button" aria-pressed={tool === x} className={tool === x ? 'on' : ''} onClick={() => setTool(x)}>{x === 'All' ? c.all : x}</button>)}</div>
                    <div className="bn-chips">{['All', 'Featured', 'Freelance'].map((x) => <button key={x} type="button" aria-pressed={kind === x} className={kind === x ? 'on' : ''} onClick={() => setKind(x)}>{x === 'All' ? c.all : x === 'Featured' ? c.projects[0].tag : c.projects[2].tag}</button>)}<button type="button" className={sort === 'az' ? 'on' : ''} aria-pressed={sort === 'az'} onClick={() => setSort(sort === 'az' ? 'n' : 'az')}>A–Z</button></div>
                    <p className="bn-small" role="status">{list.length} / {c.projects.length} {T('projects', 'مشاريع')}</p>
                </div>
                <div className="bn-grid">{list.map((p, k) => <Tile key={p.n} cls={`s4 c${(p.i % 4) + 1}`} tilt><span className="bn-num">{p.n}</span><span className="bn-tag">{p.tag}</span><h3>{p.name}</h3><p>{p.text}</p><div className="bn-chips sm" dir="ltr">{p.tools.map((t) => <span key={t}>{t}</span>)}</div><button type="button" className="bn-lnk" onClick={() => setOpenP(p.i)}>{c.openDetails} {ar ? '←' : '→'}</button></Tile>)}
                    {!list.length ? <Tile cls="s12"><p>{T('No project matches. Try clearing the filters.', 'لا يوجد مشروع مطابق. جرّب مسح المرشحات.')}</p></Tile> : null}</div>
            </section>

            <section id="skills" className="bn-sec">
                <p className="bn-eye">{c.skillsEye}</p>
                <h2>{T('Skills graph', 'خريطة المهارات')}</h2>
                <div className="bn-grid">
                    <Tile cls="s7 c5 graph"><Graph T={T} /></Tile>
                    <Tile cls="s5 c2"><h3>{T('Everything he works with', 'كل ما يعمل به')}</h3>{c.skillGroups.map(([t, l]) => <div key={t}><p className="bn-k">{t}</p><div className="bn-chips sm">{l.map((s) => <span key={s}>{s}</span>)}</div></div>)}<p className="bn-k">{c.leveling[0]}</p><div className="bn-chips sm">{c.leveling[1].map((s) => <span key={s}>{s}</span>)}</div></Tile>
                </div>
            </section>

            <section id="work" className="bn-sec">
                <p className="bn-eye">{c.caseEye}</p>
                <h2>{c.caseH}</h2>
                {c.caseNote ? <p className="bn-small">{c.caseNote}</p> : null}
                <div className="bn-chips scroll" role="tablist" aria-label="Chapters">{chapters.map((x, i) => <button key={x} type="button" role="tab" aria-selected={chap === i} className={chap === i ? 'on' : ''} onClick={() => setChap(i)}>{i + 1}. {x}</button>)}</div>
                <div className="bn-grid" dir="ltr" lang="en">
                    {chap === 0 ? <><Tile cls="s7 c1"><p className="bn-k">The goal</p><h3>{story[0][1]}</h3><p>A live marketplace where students find an apartment, a room or a single bed near their university, and owners manage everything from one dashboard. Listings on the site are demo data, and it says so in a banner.</p><a className="bn-btn dark" href="https://sakantolab.pythonanywhere.com" target="_blank" rel="noreferrer">Open the live site ↗</a></Tile><Tile cls="s5 c5"><p className="bn-k">At a glance</p><div className="bn-stats"><div><b>58</b><span>database tables</span></div><div><b>4</b><span>roles incl. super admin</span></div><div><b>2</b><span>languages, RTL</span></div></div></Tile></> : null}
                    {chap === 1 ? <Tile cls="s12 c3"><Gallery /></Tile> : null}
                    {chap === 2 ? <><Tile cls="s12 c2"><p className="bn-k">What it does</p><div className="bn-fgrid">{features.map(([n, t, d]) => <div key={t}><b>{n} · {t}</b><p>{d}</p></div>)}</div></Tile><Tile cls="s12 c1"><p className="bn-k">How it fits together</p><div className="bn-arch">{archNodes.map((n, i) => <React.Fragment key={n.t}><div><b>{n.t}</b><span>{n.d}</span></div>{i < archNodes.length - 1 ? <em aria-hidden="true">→</em> : null}</React.Fragment>)}</div><p className="bn-small">Hosted on PythonAnywhere. Source code is kept in a GitHub repository, one commit per version.</p></Tile></> : null}
                    {chap === 3 ? <><Tile cls="s6 c4"><p className="bn-k">My role</p><p>{story[1][1]}</p></Tile><Tile cls="s6 c3"><p className="bn-k">How I test</p><p>{story[2][1]}</p></Tile></> : null}
                    {chap === 4 ? <Tile cls="s12 c1"><p className="bn-k">Security work</p><ul className="bn-checks">{security.map((s) => <li key={s}><i>✓</i>{s}</li>)}</ul></Tile> : null}
                    {chap === 5 ? <Tile cls="s12 c2"><p className="bn-k">What is next</p><p>{story[3][1]}</p></Tile> : null}
                </div>
            </section>

            <section id="path" className="bn-sec">
                <p className="bn-eye">{c.pathEye}</p>
                <h2>{c.pathH}</h2>
                <div className="bn-chips">{['All', 'Work', 'Training', 'Education'].map((x) => <button key={x} type="button" aria-pressed={tl === x} className={tl === x ? 'on' : ''} onClick={() => setTl(x)}>{tlMap[x]}</button>)}</div>
                <ol className="bn-tl">{tlList.map((p, i) => <li key={p.what} className={`bn-rv c${(i % 4) + 1}`}><span>{p.when}</span><b>{p.what}</b><p>{p.detail}</p></li>)}</ol>
            </section>

            <section id="ops" className="bn-sec">
                <p className="bn-eye">{c.opsEye}</p>
                <h2>{c.opsH}</h2>
                <p className="bn-intro">{c.opsIntro}</p>
                <div className="bn-grid">{c.channels.map((ch, i) => <Tile key={ch.t} cls={`s4 c${i + 2}`} tilt><b className="bn-big" dir="ltr"><Counter to={ch.n} dec={1} suffix={ch.s} /></b><p className="bn-k">{ch.l}</p><p>{ch.t}</p><div className="bn-meter"><i style={{ width: `${(ch.n / 6.4) * 100}%` }} /></div></Tile>)}
                    <Tile cls="s12 c0"><p className="bn-k">{c.routineH}</p><div className="bn-chips sm">{c.routine.map((r) => <span key={r}>{r}</span>)}</div></Tile></div>
            </section>

            <section id="insights" className="bn-sec">
                <p className="bn-eye">{c.insEye}</p>
                <h2>{c.insH}</h2>
                <div className="bn-posts">{c.posts.map((p, i) => <article key={p.t} className={`bn-rv${post === i ? ' open' : ''}`}><button type="button" aria-expanded={post === i} onClick={() => setPost(post === i ? null : i)}><b>{p.t}</b><em>{p.d} · {p.read}</em><span aria-hidden="true">{post === i ? '−' : '+'}</span></button>{post === i ? <div>{p.body.map((b) => <p key={b}>{b}</p>)}</div> : null}</article>)}</div>
            </section>

            <section id="contact" className="bn-sec">
                <p className="bn-eye">{T('Contact', 'تواصل')}</p>
                <h2>{c.cH}</h2>
                <div className="bn-grid">
                    <Tile cls="s7 c1"><p>{c.cLead}</p><Contact c={c} key={lang} /></Tile>
                    <Tile cls="s5 c5"><p className="bn-k">{T('Elsewhere', 'في أماكن أخرى')}</p><div className="bn-links"><a href={`mailto:${MAIL}`}>{c.email}</a><a href="https://wa.me/201033158191" target="_blank" rel="noreferrer">WhatsApp ↗</a><a href="https://www.linkedin.com/in/mohamed-ashraf68" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/MohamedAshraf68" target="_blank" rel="noreferrer">GitHub ↗</a><button type="button" onClick={() => setCv(true)}>{c.cv}</button></div></Tile>
                </div>
            </section>
        </main>
        <footer className="bn-foot">{c.foot}</footer>

        <button type="button" className="bn-fab" onClick={() => { setSeed(undefined); setChat(true); }} aria-label={T('Open the AI assistant', 'افتح المساعد الذكي')}>✦ <span>{T('Ask AI', 'اسأل')}</span></button>

        {pal ? <Palette cmds={cmds} onClose={() => setPal(false)} onGo={go} /> : null}
        {chat ? <Modal onClose={() => setChat(false)} label="AI assistant" close={c.close}><p className="bn-k">✦ {T('AI assistant', 'المساعد الذكي')}</p><AssistantBox onGo={go} seed={seed} /></Modal> : null}
        {cur ? <Modal onClose={() => setOpenP(null)} label={cur.name} close={c.close}><span className="bn-tag">{cur.tag} · {cur.n}</span><h3>{cur.name}</h3><p>{cur.text}</p><dl className="bn-facts">{cur.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>{cur.link ? <a className="bn-btn dark" href={cur.link} target="_blank" rel="noreferrer">{c.gh} ↗</a> : <p className="bn-small">{c.priv}</p>}</Modal> : null}
        {cv ? <Modal onClose={() => setCv(false)} label={c.cvH} close={c.close}><h3>{name}</h3><p className="bn-small">{c.sub} · {c.about[0][1]}</p><p className="bn-k">{c.skillsH}</p><p>{c.skillGroups.flatMap((g) => g[1]).join(' · ')}</p><p className="bn-k">{c.pathH}</p><ul className="bn-cvl">{c.path.map((p) => <li key={p.what}><b>{p.what}</b> <em>{p.when}</em><br />{p.detail}</li>)}</ul><p className="bn-k">{c.projEye}</p><ul className="bn-cvl">{c.projects.map((p) => <li key={p.n}><b>{p.name}</b><br />{p.text}</li>)}</ul><p className="bn-small">{c.cvNote}</p></Modal> : null}
        {toast ? <div className="bn-toast" role="status">{toast}</div> : null}
    </div>;
}
