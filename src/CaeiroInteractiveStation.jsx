import { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Quote, Search, Image as ImageIcon, AlertTriangle } from "lucide-react";

// ---- ASSET CONFIG ----
// Put these files in your project's /public folder with the SAME names
// or change the paths below to match yours (case‑sensitive on most hosts!)
const BASE = import.meta.env.BASE_URL; // <-- add this line

const assets = {
  backgroundUrl: `${BASE}bg_starry_field.png`,
  quillUrl: `${BASE}quill.png`,
  staffUrl: `${BASE}staff.png`,
  watchUrl: `${BASE}watch.png`,
  leafUrl: `${BASE}leaf.png`,
  constellationUrl: "", // keep vector Áries if empty
};

// ---- CONTENT DATA ----
const sections = {
  importancia: {
    title: "Importância no Modernismo (Portugal)",
    bullets: [
      "Núcleo da heteronímia: Caeiro é o ponto de referência que reorganiza a experiência poética de Pessoa; a partir dele, Reis e Campos definem-se por contraste e aprendizagem.",
      "Quebra do simbólico-alegórico finissecular: reintroduz o mundo sensível como suficiente, deslocando o Modernismo português do hermetismo para a nitidez concreta.",
      "Funciona como " + "'grau zero'" + " da poesia moderna em língua portuguesa: dicção simples, cotidiano e natureza sem transcendência; uma ética do ver que influenciou leituras posteriores de modernidade (anti-retórica, anti-ornamental).",
      "Consolida em Portugal um caminho moderno alternativo ao futurismo ruidoso e ao classicismo intelectual: a modernidade pela proximidade ao real e pela desintelectualização do poema.",
      "Impacto social/educacional: tornou-se chave para a compreensão escolar e acadêmica de Pessoa (programas curriculares, manuais, ensaios), moldando a recepção pública do Modernismo como plural e laboratorial."
    ]
  },
  estilo: {
    title: "Estilo e ideias modernistas (dicção, forma, persona)",
    bullets: [
      "Verso livre e frase curta; sintaxe direta; léxico concreto (rio, erva, pedra, sol). Recusa de metáforas explicativas e de enigmas hermenêuticos.",
      "'Coisas são coisas': imanência radical. O poema descreve, não decifra; afasta transcendência, simbolismo e psicologismo.",
      "Sensationismo na base: conhecimento pelo corpo/sentidos antes do conceito. A verdade poética é fenomenal, não metafísica.",
      "Persona rústica (O Guardador de Rebanhos): uma máscara que encena anti-erudição como gesto moderno — experimentação de voz e de ética perceptiva.",
      "Forma como ética: clareza, economia, anti-ornamento; ritmo de fala e de observação (quase diário de presença)."
    ]
  },
  mestre: {
    title: "Por que é o 'mestre' dos heterónimos?",
    bullets: [
      "É o 'educador do olhar': ensina Reis (medida/clássico) e Campos (excesso/futurista) a ancorarem-se no real. Mestre não por erudição, mas por método perceptivo.",
      "Pedra de toque da heteronímia: Reis procura o equilíbrio que Caeiro encarna; Campos, o antídoto para a ansiedade da máquina/urbano.",
      "No mito de Pessoa, Caeiro 'nasce inteiro' no Dia Triunfal (08/03/1914): surge como modelo acabado, a partir do qual os demais se articulam.",
      "Autoridade paradoxal: sendo 'anti-intelectual', orienta intelectualmente os outros — disciplina os modos de dizer e de ver.",
      "Mestria como simplicidade difícil: rebaixamento do tom (colóquio com a paisagem) e alta exigência de atenção (olhar sem conceitos)."
    ]
  },
  ideais: {
    title: "Caeiro e os ideais modernistas (ruptura, pluralidade, ética do real)",
    bullets: [
      "Ruptura formal/temática: laboratório heteronímico como programa de modernidade — múltiplas poéticas convivem sob uma mesma assinatura civil (Pessoa).",
      "Descentramento do 'eu': identidade como palco; Caeiro relativiza a interioridade romântica e ensina a 'ver de fora'.",
      "Imanência e paganismo sereno: a natureza basta; recusa transcendências e destinos teleológicos — um modernismo da proximidade ao mundo.",
      "Universalismo concreto: a experiência local (campo, clima, objetos) torna-se via para pensar modernidade sem cosmopolitismo retórico.",
      "Recepção e legado: alimenta leituras contemporâneas sobre atenção plena/descrição fenomenológica na literatura; inspira poéticas de minimalismo e de antirretórica."
    ]
  },
  curiosidades: {
    title: "Mito biográfico, tempo e horóscopo (o 'jogo' de Pessoa)",
    bullets: [
      "Dia Triunfal (08/03/1914): Pessoa relata a súbita emergência de Caeiro (e, em seguida, de Reis e Campos). A narrativa estrutura a mitologia de autor.",
      "Biografia ficcional: data de nascimento (16/04/1889), vida no campo, morte precoce por tuberculose — peças de um dossiê inventado para dar verossimilhança à persona.",
      "Horóscopo (Áries) e astrologia de gabinete: Pessoa cria mapas para os heterónimos; não para 'provar', mas para compor coerência de temperamento (ímpeto/serenidade).",
      "Tempo como metáfora de método: relógio/calendário marcam uma poética da presença — 'agora' contra teleologias; cada instante é suficiente.",
      "Como ler publicamente: separar Pessoa civil de Caeiro personagem; tratar datas e signos como parte do projeto estético, não como dados biográficos factuais."
    ]
  }
};

// ---- QUIZ STAGES (multi‑etapas) ----
const STAGES = [
  {
    key: 'bio',
    title: 'Quem foi Caeiro? — Bio × Ficção',
    leftLabel: 'Biográfico (personagem)',
    rightLabel: 'Ficcional/Metapoético',
    items: [
      { id: 'b1', text: 'Nascido em 16/04/1889; morre jovem (tuberculose).', correct: 'left' },
      { id: 'b2', text: 'É a persona "grau zero" criada para recentrar Pessoa.', correct: 'right' },
      { id: 'b3', text: 'Viveu no campo, afastado da vida urbana lisboeta.', correct: 'left' },
      { id: 'b4', text: 'Serve como eixo que disciplina outros heterónimos.', correct: 'right' },
    ],
  },
  {
    key: 'visao',
    title: 'Visão do mundo — Sentir × Interpretar',
    leftLabel: 'Sentir (ver, tocar, ouvir)',
    rightLabel: 'Interpretar (metaforizar, simbolizar)',
    items: [
      { id: 'q1', text: 'Ver o rio como água que corre.', correct: 'left' },
      { id: 'q2', text: 'Buscar o sentido secreto das coisas.', correct: 'right' },
      { id: 'q3', text: 'Chamar a pedra de pedra, só.', correct: 'left' },
      { id: 'q4', text: 'Transformar o campo em metáfora da alma.', correct: 'right' },
    ],
  },
  {
    key: 'poetica',
    title: 'Poética — Imanência × Transcendência',
    leftLabel: 'Imanência/Natureza concreta',
    rightLabel: 'Transcendência/Simbolismo',
    items: [
      { id: 'p1', text: 'A natureza basta: "as coisas são o que são".', correct: 'left' },
      { id: 'p2', text: 'Objetos servem como chaves para o invisível.', correct: 'right' },
      { id: 'p3', text: 'Conhecimento pelos sentidos antes das ideias.', correct: 'left' },
      { id: 'p4', text: 'A paisagem é alegoria da subjetividade.', correct: 'right' },
    ],
  },
  {
    key: 'heteronimos',
    title: 'Caeiro × Outros heterónimos',
    leftLabel: 'Caeiro',
    rightLabel: 'Outros (Reis/Campos/Soares)',
    items: [
      { id: 'h1', text: 'Verso rústico, anti-metafísico: ver sem interpretar.', correct: 'left' },
      { id: 'h2', text: 'Energia futurista, exaltação da máquina ("Ode Triunfal").', correct: 'right' },
      { id: 'h3', text: 'Guardador de rebanhos; paganismo campestre.', correct: 'left' },
      { id: 'h4', text: 'Estoicismo e medida clássica; odes com latinismos.', correct: 'right' },
      { id: 'h5', text: 'Horóscopo de Áries atribuído; biografia fictícia simples.', correct: 'left' },
      { id: 'h6', text: 'Tédio urbano, prosa fragmentária do "Livro do Desassossego".', correct: 'right' },
    ],
  },
];

function getStageItems(i){ return STAGES[i]?.items || []; }

function scoreBins(bins, items){
  let s = 0;
  items.forEach((it)=>{
    if (bins.left.includes(it.id) && it.correct === 'left') s++;
    if (bins.right.includes(it.id) && it.correct === 'right') s++;
  });
  return s;
}

const TEST_CASES = [
  { name: 'Stage2 todos corretos', stage: 1, bins: { left: ['q1','q3'], right: ['q2','q4'] }, expected: 4 },
  { name: 'Stage2 invertidos', stage: 1, bins: { left: ['q2','q4'], right: ['q1','q3'] }, expected: 0 },
  // Added coverage for the new heterónimos stage
  { name: 'Stage4 Caeiro vs Outros — básicos', stage: 3, bins: { left: ['h1','h3','h5'], right: ['h2','h4','h6'] }, expected: 6 },
  { name: 'Stage4 invertidos', stage: 3, bins: { left: ['h2','h4','h6'], right: ['h1','h3','h5'] }, expected: 0 },
];

export default function CaeiroInteractiveStation() {
  const [active, setActive] = useState("importancia");
  const [dragging, setDragging] = useState(null);
  const [bins, setBins] = useState({ left: [], right: [] });
  const [score, setScore] = useState(null);
  const [showTests, setShowTests] = useState(false);
  const [testResults, setTestResults] = useState([]);
  const [guide, setGuide] = useState(false);
  const [useImages, setUseImages] = useState(true); // default ON — você forneceu assets
  const [stage, setStage] = useState(0);
  const items = getStageItems(stage);
  const leftLabel = STAGES[stage].leftLabel;
  const rightLabel = STAGES[stage].rightLabel;
  const titleStage = STAGES[stage].title; // default ON — you provided assets

  const handleDrop = (binKey) => {
    if (!dragging) return;
    setBins((b) => {
      const clean = { left: b.left.filter(x=>x!==dragging), right: b.right.filter(x=>x!==dragging) };
      clean[binKey] = [...clean[binKey], dragging];
      return clean;
    });
    setDragging(null);
  };

  const evaluate = () => {
    const s = scoreBins(bins, items);
    setScore(`${s}/${items.length}`);
  };

  const runTests = () => {
    const results = TEST_CASES.map((tc) => {
      const got = scoreBins(tc.bins, getStageItems(tc.stage));
      return { ...tc, got, pass: got === tc.expected };
    });
    setTestResults(results);
    setShowTests(true);
  };

  // ---- Hotspot wrapper (stable placement) ----
  const Hotspot = ({ x, y, label, onClick, children }) => (
    <g transform={`translate(${x} ${y})`}>
      <motion.g
        onClick={onClick}
        initial={{ scale: 0.98, opacity: 0.95 }}
        whileHover={{ scale: 1.04, filter: "drop-shadow(0 0 8px rgba(255,255,255,0.9))" }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        role="button"
        tabIndex={0}
        aria-label={label}
        className="cursor-pointer"
      >
        <circle cx="0" cy="0" r="70" fill="transparent" />
        {children}
        {guide && (
          <motion.text x={0} y={-80} className="fill-white text-[12px]" textAnchor="middle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {label}
          </motion.text>
        )}
      </motion.g>
    </g>
  );

  // ---- Image sprite with graceful fallback & diagnostics ----
  const Img = ({ href, x, y, w, h, alt }) => {
    const [ok, setOk] = useState(true);
    return ok ? (
      <image
        href={href}
        xlinkHref={href}
        x={x}
        y={y}
        width={w}
        height={h}
        preserveAspectRatio="xMidYMid meet"
        onError={() => setOk(false)}
      />
    ) : (
      <g>
        <rect x={x} y={y} width={w} height={h} fill="#111827" opacity="0.6" stroke="#ef4444" strokeWidth="2" />
        <foreignObject x={x} y={y} width={w} height={h}>
          <div xmlns="http://www.w3.org/1999/xhtml" style={{fontSize:12,color:'white',padding:6,display:'flex',gap:6,alignItems:'center'}}>
            <span>Imagem não encontrada:</span>
            <code>{href}</code>
          </div>
        </foreignObject>
      </g>
    );
  };

  const AriesConstellation = ({ onClick, label }) => {
    if (useImages && assets.constellationUrl) {
      return (
        <Hotspot x={600} y={140} label={label} onClick={onClick}>
          <Img href={assets.constellationUrl} x={-90} y={-40} w={180} h={90} alt="constelação"/>
        </Hotspot>
      );
    }
    const pts = [
      { x: 0, y: 0 },
      { x: 40, y: -10 },
      { x: 85, y: -15 },
      { x: 130, y: -5 },
      { x: 170, y: 10 },
    ];
    return (
      <Hotspot x={600} y={140} label={label} onClick={onClick}>
        <g>
          {pts.slice(1).map((p, i) => (
            <line key={i} x1={pts[i].x} y1={pts[i].y} x2={p.x} y2={p.y} stroke="#fff" strokeWidth="2" opacity="0.9" />
          ))}
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#fff" />
          ))}
        </g>
      </Hotspot>
    );
  };

  // ---- Sprite helpers ----
  const LeafSprite = () => (
    useImages && assets.leafUrl ? (
      <Img href={assets.leafUrl} x={-30} y={-40} w={90} h={90} alt="folha"/>
    ) : (
      <g>
        <rect x="-8" y="25" width="16" height="100" rx="8" fill="#14532d"/>
        <ellipse cx="0" cy="15" rx="28" ry="14" fill="#22c55e"/>
        <ellipse cx="-18" cy="8" rx="12" ry="7" fill="#16a34a"/>
        <ellipse cx="18" cy="8" rx="12" ry="7" fill="#16a34a"/>
      </g>
    )
  );

  const QuillSprite = () => (
    useImages && assets.quillUrl ? (
      <Img href={assets.quillUrl} x={-35} y={-95} w={140} h={140} alt="pena"/>
    ) : (
      <g>
        <path d="M0 0 C 50 -70, 150 -50, 200 -15 C 150 -10, 50 10, 0 0" fill="#e5e7eb" opacity="0.9"/>
        <rect x="-2" y="-2" width="14" height="100" rx="7" fill="#374151"/>
      </g>
    )
  );

  const StaffSprite = () => (
    useImages && assets.staffUrl ? (
      <Img href={assets.staffUrl} x={-32} y={-140} w={90} h={260} alt="cajado"/>
    ) : (
      <g>
        <path d="M-10 -80 C -30 -120, 40 -120, 10 -80" fill="#f3f4f6" stroke="#111827" strokeWidth="4"/>
        <rect x="-6" y="-70" width="12" height="160" rx="6" fill="#f3f4f6" stroke="#111827" strokeWidth="4"/>
      </g>
    )
  );

  // NEW: watch sprite
  const WatchSprite = () => (
    useImages && assets.watchUrl ? (
      <Img href={assets.watchUrl} x={-50} y={-50} w={110} h={110} alt="relógio de bolso"/>
    ) : (
      <g>
        <circle cx="0" cy="20" r="42" fill="#9ca3af" />
        <circle cx="0" cy="20" r="36" fill="#f3f4f6" />
        <rect x="-8" y="-2" width="16" height="16" rx="4" fill="#9ca3af"/>
      </g>
    )
  );

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-100 via-emerald-50 to-amber-50 text-slate-800">
      {/* HERO */}
      <div className="relative w-full max-w-6xl mx-auto p-4 md:p-8">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Estação Interativa — Alberto Caeiro</h1>
          <div className="flex items-center gap-2">
            <button onClick={() => setGuide((g) => !g)} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg_WHITE/70 shadow hover:bg-white">
              <Search className="w-3.5 h-3.5"/> {guide ? "Ocultar dicas" : "Mostrar dicas"}
            </button>
            <button onClick={() => setUseImages((v) => !v)} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-white/70 shadow hover:bg-white">
              <ImageIcon className="w-3.5 h-3.5"/> {useImages ? "Usar vetores" : "Usar imagens"}
            </button>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-xl ring-1 ring-black/5">
          <svg viewBox="0 0 1200 520" className="w-full h-[56vh] min-h-[420px] max-h-[640px]">
            {/* BACKGROUND */}
            {useImages && assets.backgroundUrl ? (
              <image href={assets.backgroundUrl} xlinkHref={assets.backgroundUrl} x="0" y="0" width="1200" height="520" preserveAspectRatio="xMidYMid slice" />
            ) : (
              <>
                <defs>
                  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0b1b4f"/>
                    <stop offset="60%" stopColor="#1e3a8a"/>
                    <stop offset="100%" stopColor="#065f46"/>
                  </linearGradient>
                  <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#065f46"/>
                    <stop offset="100%" stopColor="#10b981"/>
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="1200" height="520" fill="url(#sky)" />
                {Array.from({ length: 80 }).map((_, i) => {
                  const rand = (seed) => { const x = Math.sin(seed * 9999) * 10000; return x - Math.floor(x); };
                  const cx = Math.floor(rand(i + 1) * 1200);
                  const cy = Math.floor(rand(i + 2) * 200) + 10;
                  const r = rand(i + 3) * 1.8 + 0.2;
                  return <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" opacity="0.75" />;
                })}
                <circle cx="980" cy="120" r="42" fill="#fbbf24" opacity="0.9" />
                <ellipse cx="320" cy="480" rx="460" ry="190" fill="url(#hill)" />
                <ellipse cx="900" cy="500" rx="420" ry="200" fill="#047857" opacity="0.85" />
              </>
            )}

            {/* HOTSPOTS (positions) */}
            <Hotspot x={420} y={360} label="Importância" onClick={() => setActive("importancia")}>
              <LeafSprite />
            </Hotspot>

            <Hotspot x={70} y={290} label="Estilo (dicção e forma)" onClick={() => setActive("estilo")}>
              <QuillSprite />
            </Hotspot>

            {/* Staff (cajado) for ‘Mestre’ */}
            <Hotspot x={1120} y={260} label="‘Mestre’" onClick={() => setActive("mestre")}>
              <StaffSprite />
            </Hotspot>

            <Hotspot x={870} y={430} label="Tempo (curiosidades)" onClick={() => setActive("curiosidades")}>
              <WatchSprite />
            </Hotspot>

            <AriesConstellation label="Curiosidades (Áries)" onClick={() => setActive("curiosidades")} />

            <motion.text x={600} y={505} className="fill-white" textAnchor="middle" initial={{ opacity: 0 }} animate={{ opacity: 0.95 }}>
              Clique nos objetos — como num museu a céu aberto — para navegar pelos tópicos.
            </motion.text>
          </svg>
        </div>

        {/* If any image failed, show a small hint */}
        <div className="mt-2 text-xs text-slate-600 flex items-center gap-1">
        </div>
      </div>

      {/* INFO BELOW */}
      <div className="w-full max-w-5xl mx-auto px-4 md:px-6 pb-10 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { k: "importancia", label: "Importância" },
            { k: "estilo", label: "Estilo" },
            { k: "mestre", label: "Mestre" },
            { k: "ideais", label: "Ideais modernistas" },
            { k: "tempo", label: "Tempo" },
            { k: "horoscopo", label: "Horóscopo" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setActive(t.k)}
              className={
                active === t.k
                  ? "px-3 py-1.5 rounded-full text-sm shadow bg-white"
                  : "px-3 py-1.5 rounded-full text-sm shadow bg-white/70 hover:bg-white"
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl p-5 md:p-6 bg-white shadow-lg">
          <h2 className="text-xl md:text-2xl font-semibold mb-2">{sections[active].title}</h2>
          <ul className="list-disc ml-5 space-y-2">
            {sections[active].bullets.map((b, i) => (
              <li key={i} className="leading-relaxed">{b}</li>
            ))}
          </ul>
        </motion.div>

        {/* Mini‑game */}
        <div className="rounded-3xl p-5 md:p-6 bg-white shadow-lg">
          <div className="flex items-center gap-2 mb-3">
            <Quote className="w-5 h-5"/>
            <h3 className="text-lg font-semibold">Mini‑jogo — {titleStage}</h3>
          </div>
          <p className="text-sm opacity-80 mb-4">Arraste as frases (paráfrases de ideias típicas) para o balde correto. Depois clique em <em>Avaliar</em>.</p>

          <div className="grid md:grid-cols-3 gap-3">
            <div className="md:col-span-1 space-y-2">
              {items.filter(q => !bins.left.includes(q.id) && !bins.right.includes(q.id)).map((q) => (
                <div
                  key={q.id}
                  draggable
                  onDragStart={(e) => { setDragging(q.id); e.dataTransfer.setData('text/plain', q.id); e.dataTransfer.effectAllowed='move'; }}
                  onDragEnd={()=>setDragging(null)}
                  className="cursor-grab active:cursor-grabbing select-none border rounded-xl px-3 py-2 bg-slate-50 hover:bg-slate-100 shadow-sm"
                >{q.text}</div>
              ))}
              <div className="text-xs text-slate-500 mt-2 flex items-center gap-1"><HelpCircle className="w-3 h-3"/>Arraste para um dos baldes ao lado.</div>
            </div>

            <div className="md:col-span-2 grid grid-cols-2 gap-3">
              {['left','right'].map((binKey) => (
                <div key={binKey} className="border-2 border-dashed rounded-2xl p-3 min-h-[120px]"
                     onDragOver={(e)=>e.preventDefault()} onDrop={()=>handleDrop(binKey)}>
                  <div className="text-sm font-medium mb-2">{binKey==='left' ? leftLabel : rightLabel}</div>
                  <div className="space-y-2">
                    {bins[binKey].map((id) => {
                    const item = items.find((q)=>q.id===id);
                    if (!item) return null;
                    return (
                      <div key={id} draggable onDragStart={(e)=>{ setDragging(id); e.dataTransfer.setData('text/plain', id); e.dataTransfer.effectAllowed='move'; }} onDragEnd={()=>setDragging(null)} className="cursor-grab active:cursor-grabbing border rounded-xl px-3 py-2 bg-emerald-50 shadow-sm">{item.text}</div>
                    );
                  })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button onClick={evaluate} className="px-4 py-2 rounded-xl shadow bg-emerald-600 text-white hover:bg-emerald-700">Avaliar</button>
            <button onClick={()=>{setBins({left:[], right:[]}); setScore(null);}} className="px-4 py-2 rounded-xl shadow bg-slate-200 hover:bg-slate-300">Limpar</button>
            {score && <span className="text-sm">Pontuação: <strong>{score}</strong></span>}
            <button onClick={runTests} className="text-xs underline text-slate-600 hover:text-slate-800">Testes</button>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={()=>{ setStage( (stage+1) % STAGES.length ); setBins({left:[], right:[]}); setScore(null); }} className="px-3 py-2 rounded-lg bg-amber-200 hover:bg-amber-300 text-amber-900 shadow">Próxima etapa</button>
              <button onClick={()=>{ setStage(0); setBins({left:[], right:[]}); setScore(null); }} className="px-3 py-2 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 shadow">Recomeçar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
