import { useState } from "react";
import { ArrowDown, ArrowRight, Crown, ExternalLink, Goal, Play, Sparkles, Trophy } from "lucide-react";
import { Badge } from "@/design-system/primitives/Badge";
import { Button } from "@/design-system/primitives/Button";

type Era = {
  id: string;
  team: string;
  years: string;
  games: number;
  goals: number;
  headline: string;
  story: string;
  highlight: string;
  tone: string;
  accent: string;
  short: string;
  videoId: string;
  videoTitle: string;
  videoChannel: string;
};

const eras: Era[] = [
  {
    id: "santos",
    team: "Santos",
    years: "2009 — 2013",
    games: 225,
    goals: 136,
    headline: "O começo de tudo.",
    story: "Dribles, improviso e uma geração inteira querendo jogar como ele.",
    highlight: "Libertadores · 2011",
    tone: "from-[#a8f238] via-[#438f38] to-[#143d2c]",
    accent: "#a8f238",
    short: "SANTOS",
    videoId: "hsR_CWH_qvg",
    videoTitle: "50 LANCES GENIAIS de Neymar no Santos",
    videoChannel: "Futebol Nacional",
  },
  {
    id: "barcelona",
    team: "Barcelona",
    years: "2013 — 2017",
    games: 186,
    goals: 105,
    headline: "O craque virou lenda.",
    story: "Sociedade histórica com Messi e Suárez, coroada com uma Champions.",
    highlight: "Champions League · 2015",
    tone: "from-[#ff524e] via-[#b82038] to-[#263575]",
    accent: "#ff625c",
    short: "BARÇA",
    videoId: "40_R3lyMMRo",
    videoTitle: "Neymar Prime in Barcelona is Unforgettable",
    videoChannel: "Niel Del Rio",
  },
  {
    id: "psg",
    team: "Paris Saint-Germain",
    years: "2017 — 2023",
    games: 173,
    goals: 118,
    headline: "O protagonista absoluto.",
    story: "Mais liberdade para criar, decidir jogos e carregar o ataque.",
    highlight: "5× campeão francês",
    tone: "from-[#4c83ff] via-[#213d95] to-[#161b40]",
    accent: "#79a2ff",
    short: "PARIS",
    videoId: "k4UpLs6j7Fk",
    videoTitle: "Neymar's First Season at PSG was UNREAL",
    videoChannel: "MNcompsJR",
  },
  {
    id: "al-hilal",
    team: "Al Hilal",
    years: "2023 — 2025",
    games: 7,
    goals: 1,
    headline: "Uma passagem interrompida.",
    story: "A lesão limitou a sequência; foram poucos jogos antes da saída em 2025.",
    highlight: "Saudi Pro League · 2023–24",
    tone: "from-[#35c982] via-[#087849] to-[#063b35]",
    accent: "#53e39b",
    short: "AL HILAL",
    videoId: "1rMtkEAHpi8",
    videoTitle: "Neymar Jr 2024 — Al Hilal: skills, goals and assists",
    videoChannel: "Craziest Players",
  },
];

type VoteCounts = Record<string, number>;
const voteStorageKey = "neymar-era-votes-v1";

function readVotes(): VoteCounts {
  try {
    const saved = localStorage.getItem(voteStorageKey);
    if (saved) return JSON.parse(saved) as VoteCounts;
  } catch {
    // Start with an empty local poll when storage is unavailable.
  }
  return Object.fromEntries(eras.map((era) => [era.id, 0]));
}

function EraCard({
  era,
  votes,
  totalVotes,
  selected,
  onVote,
}: {
  era: Era;
  votes: number;
  totalVotes: number;
  selected: boolean;
  onVote: () => void;
}) {
  const share = totalVotes ? Math.round((votes / totalVotes) * 100) : 0;
  const goalsPerGame = (era.goals / era.games).toFixed(2);

  return (
    <article className={`group overflow-hidden rounded-[24px] border transition-all duration-300 ${selected ? "border-[#c8ff41] bg-[#151a15] shadow-[0_0_0_1px_rgba(200,255,65,.18)]" : "border-white/10 bg-[#111512] hover:border-white/25"}`}>
      <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${era.tone}`}>
        <div className="absolute inset-0 opacity-35" style={{ backgroundImage: "linear-gradient(135deg, transparent 48%, rgba(255,255,255,.16) 49%, transparent 50%), linear-gradient(45deg, transparent 48%, rgba(255,255,255,.08) 49%, transparent 50%)", backgroundSize: "40px 40px" }} />
        <div className="absolute -right-5 -top-16 select-none font-black leading-none tracking-[-.12em] text-white/15" style={{ fontSize: 220 }}>10</div>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.22em] text-white/70">{era.years}</p>
          <h3 className="mt-1 text-3xl font-black tracking-tight !text-white">{era.short}</h3>
          </div>
          <Badge variant="accent" className="rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-sm">
            {era.highlight}
          </Badge>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 className="text-xl font-bold !text-white">{era.team}</h4>
            <p className="mt-1 text-sm text-[#a6b0a5]">{era.headline}</p>
          </div>
          {selected && <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#c8ff41] text-sm font-black text-[#10150c]">✓</span>}
        </div>
        <p className="mt-4 min-h-10 text-sm leading-6 text-[#c1c9c0]">{era.story}</p>
        {era.games < 20 && <p className="mt-2 inline-flex rounded-full border border-[#53e39b]/25 bg-[#53e39b]/[.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#8ee8b7]">Amostra curta por lesão</p>}

        <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-[#859087]">Jogos</p>
            <p className="mt-1 text-xl font-bold text-white">{era.games}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-[#859087]">Gols</p>
            <p className="mt-1 text-xl font-bold text-white">{era.goals}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-[#859087]">Gols/jogo</p>
            <p className="mt-1 text-xl font-bold text-white">{goalsPerGame}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[#a6b0a5]">
          <span>{totalVotes ? `${votes} ${votes === 1 ? "voto" : "votos"} neste navegador` : "A votação começa com você"}</span>
          <span className="font-semibold text-white">{share}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${share}%`, backgroundColor: era.accent }} />
        </div>
        <Button
          onClick={onVote}
          className={`mt-5 h-11 rounded-xl text-sm font-bold transition-all ${selected ? "bg-[#c8ff41] text-[#10150c] hover:bg-[#d8ff75]" : "border border-white/15 bg-white/[.06] text-white hover:border-[#c8ff41]/60 hover:bg-white/10"}`}
        >
          {selected ? "Seu voto está aqui" : `Votar em ${era.team}`}
        </Button>
      </div>
    </article>
  );
}

function VideoCard({ era }: { era: Era }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="overflow-hidden rounded-[20px] border border-white/10 bg-[#111512]">
      <div className="aspect-video bg-black">
        {playing ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${era.videoId}?autoplay=1&rel=0`}
            title={`${era.team}: ${era.videoTitle}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group relative h-full w-full overflow-hidden text-left" aria-label={`Reproduzir melhores momentos de Neymar no ${era.team}`}>
            <img src={`https://i.ytimg.com/vi/${era.videoId}/hqdefault.jpg`} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10" />
            <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-[#c8ff41] text-[#10150c] shadow-[0_8px_32px_rgba(0,0,0,.4)] transition-transform group-hover:scale-110"><Play size={21} fill="currentColor" /></span></span>
            <span className="absolute bottom-3 left-3 right-3 text-xs font-bold text-white">Melhores momentos · {era.team}</span>
          </button>
        )}
      </div>
      <div className="p-4">
        <p className="text-[10px] font-bold uppercase tracking-[.18em]" style={{ color: era.accent }}>{era.years}</p>
        <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-white">{era.videoTitle}</h3>
        <a href={`https://www.youtube.com/watch?v=${era.videoId}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9ca69d] transition-colors hover:text-white">
          YouTube · {era.videoChannel} <ExternalLink size={12} />
        </a>
      </div>
    </article>
  );
}

export function HomePage() {
  const [votes, setVotes] = useState<VoteCounts>(readVotes);
  const [myVote, setMyVote] = useState<string | null>(() => {
    try { return localStorage.getItem(`${voteStorageKey}-choice`); } catch { return null; }
  });
  const totalVotes = eras.reduce((sum, era) => sum + (votes[era.id] ?? 0), 0);
  const leader = totalVotes ? [...eras].sort((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0))[0] : null;
  const selectedVoteEra = myVote ? eras.find((era) => era.id === myVote) : null;

  function castVote(eraId: string) {
    setVotes((current) => {
      const next = { ...current };
      if (myVote && myVote !== eraId) next[myVote] = Math.max(0, (next[myVote] ?? 0) - 1);
      if (myVote !== eraId) next[eraId] = (next[eraId] ?? 0) + 1;
      try {
        localStorage.setItem(voteStorageKey, JSON.stringify(next));
        localStorage.setItem(`${voteStorageKey}-choice`, eraId);
      } catch {
        // The vote still works for this session if local storage is blocked.
      }
      return next;
    });
    setMyVote(eraId);
    document.getElementById("placar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-[#0b0e0c] text-white">
      <section className="relative overflow-hidden border-b border-white/[.08]">
        <div className="pointer-events-none absolute -right-36 top-[-18rem] h-[42rem] w-[42rem] rounded-full border border-[#c8ff41]/10" />
        <div className="pointer-events-none absolute -right-20 top-[-14rem] h-[34rem] w-[34rem] rounded-full border border-[#c8ff41]/[.08]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.1fr_.9fr] lg:gap-16 lg:px-10 lg:pb-24">
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" className="rounded-full bg-[#c8ff41] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#10150c]">Arquivo do futebol</Badge>
              <span className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#879188]">Especial camisa 10</span>
            </div>
            <h1 className="mt-7 max-w-3xl text-[clamp(3.3rem,8vw,6.7rem)] font-black leading-[.91] tracking-[-.075em] !text-white">
              Qual foi a<br />melhor era do<br /><span className="text-[#c8ff41]">Neymar?</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#a9b2aa] sm:text-lg sm:leading-8">
              Do menino da Vila ao craque mundial. Compare números, momentos e legado — depois escolha a versão que mais marcou você.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#eras" className="inline-flex h-12 items-center gap-3 rounded-full bg-[#c8ff41] px-6 text-sm font-extrabold text-[#10150c] transition-transform hover:translate-y-[-2px]">
                Comparar as eras <ArrowDown size={16} strokeWidth={2.5} />
              </a>
              <span className="text-xs text-[#879188]">4 capítulos · 1 debate sem fim</span>
            </div>
            <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-5">
              <div className="flex -space-x-2">
                {eras.map((era) => <span key={era.id} className={`h-8 w-8 rounded-full border-2 border-[#0b0e0c] bg-gradient-to-br ${era.tone}`} />)}
              </div>
              <p className="text-xs leading-5 text-[#a9b2aa]">Santos <span className="text-white/30">/</span> Barcelona <span className="text-white/30">/</span> Paris <span className="text-white/30">/</span> Riyadh</p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[490px] lg:max-w-none">
            <div className="absolute inset-8 rounded-[45%] bg-[#c8ff41]/10 blur-3xl" />
            <div className="relative aspect-[.88] overflow-hidden rounded-[34px] border border-white/10 bg-[radial-gradient(ellipse_at_65%_18%,rgba(200,255,65,.18),transparent_38%),linear-gradient(145deg,#1d261e,#101512_58%,#151a16)]">
              <img src="/images/neymar-barcelona-2015.jpg" alt="Neymar em campo pelo Barcelona em 2015" className="absolute inset-0 h-full w-full object-cover object-[center_22%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] via-[#0b0e0c]/25 to-[#0b0e0c]/10" />
              <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
              <div className="absolute left-6 top-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.23em] text-[#a9b2aa]">
                <span className="h-2 w-2 rounded-full bg-[#c8ff41] shadow-[0_0_12px_#c8ff41]" /> Uma carreira. Muitas versões.
              </div>
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-[#0b0e0c]/75 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#879188]">A pergunta da vez</p>
                    <p className="mt-1 text-lg font-bold text-white">Qual Neymar é o seu?</p>
                  </div>
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#c8ff41] text-[#10150c]"><Sparkles size={19} /></div>
                </div>
              </div>
            </div>
            <p className="mt-2 text-right text-[10px] text-[#7e8a80]">
              <a href="https://commons.wikimedia.org/wiki/File:Neymar_-_FC_Barcelona_-_2015.jpg" target="_blank" rel="noreferrer" className="hover:text-white">Foto: Alex Fau / Wikimedia Commons · CC BY 2.0</a>
            </p>
            <div className="absolute -bottom-4 -left-3 hidden rounded-full border border-white/10 bg-[#151a16] px-4 py-2 text-xs font-semibold text-[#d7ded6] shadow-xl sm:block">
              <span className="mr-2 text-[#c8ff41]">✳</span> Escolha seu capítulo favorito
            </div>
          </div>
        </div>
      </section>

      <section id="eras" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.22em] text-[#c8ff41]">Três versões, três histórias</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight !text-white sm:text-4xl">Escolha a sua era</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#9ca69d]">Compare os números de clube e vote no período que teve o Neymar mais decisivo.</p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[.04] px-3 py-2 text-xs text-[#c1c9c0] sm:self-auto">
            <Goal size={14} className="text-[#c8ff41]" /> Dados de clube · todas as competições
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
          {eras.map((era) => (
            <div key={era.id}>
              <EraCard
                era={era}
                votes={votes[era.id] ?? 0}
                totalVotes={totalVotes}
                selected={myVote === era.id}
                onVote={() => castVote(era.id)}
              />
            </div>
          ))}
        </div>
        <p className="mt-4 text-[11px] leading-5 text-[#768078]">Números de jogos e gols são aproximados e podem variar conforme a fonte e o critério de contagem.</p>
      </section>

      <div className="border-y border-white/[.08] bg-[#101411]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[.85fr_1.15fr] lg:px-10">
      <section id="videos" className="scroll-mt-24 order-2 min-w-0 lg:col-start-2">
        <div className="max-w-none py-0">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.22em] text-[#c8ff41]">Relembre os lances</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight !text-white sm:text-4xl">Neymar em cada camisa</h2>
              <p className="mt-2 text-sm text-[#9ca69d]">Um vídeo de melhores momentos para cada clube da comparação.</p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[.04] px-3 py-2 text-xs text-[#c1c9c0] sm:self-auto"><Play size={13} className="text-[#c8ff41]" /> Clique na capa para assistir</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {eras.map((era) => <VideoCard key={era.id} era={era} />)}
          </div>
          <p className="mt-4 text-[11px] text-[#768078]">Vídeos incorporados do YouTube; cada canal mantém os direitos e a disponibilidade do próprio conteúdo.</p>
        </div>
      </section>

      <section id="placar" className="scroll-mt-24 order-1 min-w-0 lg:col-start-1 lg:row-start-1">
        <div className="grid max-w-none gap-5 px-0 py-0">
          <div>
            <div className="flex items-center gap-2 text-[#c8ff41]"><Trophy size={17} /><span className="text-[11px] font-bold uppercase tracking-[.2em]">O placar da torcida</span></div>
            <h2 className="mt-4 text-3xl font-black tracking-tight !text-white sm:text-4xl">A discussão é sua.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[#9ca69d]">Vote em uma era e veja o resultado mudar. Seu voto fica salvo neste navegador; ainda não há uma votação global.</p>
            <a href="#eras" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#c8ff41] hover:text-white">Voltar às eras <ArrowRight size={15} /></a>
            {selectedVoteEra && (
              <div className="mt-6 rounded-[20px] border border-[#c8ff41]/30 bg-[#c8ff41]/[.04] p-3 sm:p-4">
                <p className="mb-3 text-sm font-bold text-[#c8ff41]">Você escolheu {selectedVoteEra.team}. Veja um lance dessa era:</p>
                <VideoCard key={selectedVoteEra.id} era={selectedVoteEra} />
              </div>
            )}
          </div>
          <div className="rounded-[24px] border border-white/10 bg-[#0b0e0c] p-5 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#879188]">Votação neste navegador</p>
                <p className="mt-1 text-2xl font-black text-white">{totalVotes ? `${totalVotes} ${totalVotes === 1 ? "voto" : "votos"}` : "Seja o primeiro"}</p>
              </div>
              {leader && totalVotes > 0 && <Badge variant="accent" className="rounded-full bg-[#c8ff41] text-[#10150c]">Na frente: {leader.team}</Badge>}
            </div>
            <div className="mt-5 space-y-5">
              {eras.map((era) => {
                const share = totalVotes ? Math.round(((votes[era.id] ?? 0) / totalVotes) * 100) : 0;
                return (
                  <div key={era.id}>
                    <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                      <span className="font-semibold text-white">{era.team}</span>
                      <span className="text-[#9ca69d]">{share}% <span className="text-white/30">·</span> {votes[era.id] ?? 0}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${share}%`, backgroundColor: era.accent }} /></div>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 flex items-center gap-2 text-[11px] text-[#768078]"><Crown size={13} className="text-[#c8ff41]" /> Você pode trocar seu voto a qualquer momento.</p>
          </div>
        </div>
      </section>
        </div>
      </div>

      <section id="metodologia" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-6 rounded-[24px] border border-white/10 bg-[linear-gradient(120deg,rgba(200,255,65,.08),rgba(255,255,255,.02)_42%,rgba(255,255,255,.02))] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#c8ff41]">Como pensar nessa escolha</p>
            <h2 className="mt-2 text-2xl font-black !text-white">Números contam só uma parte.</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#9ca69d]">Considere o impacto, o nível das atuações, os títulos e o que cada fase significou para você. A melhor era não precisa ser a mesma para todo mundo.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#cbd3ca]">
            {["Impacto", "Gols", "Títulos", "Memória"].map((item) => <span key={item} className="rounded-full border border-white/10 bg-[#0b0e0c] px-3 py-2">{item}</span>)}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[.08] px-5 py-6 text-center text-[11px] text-[#6f7971]">
        Um debate de futebol feito para torcedores. Os votos são locais e não representam uma pesquisa oficial.
      </footer>
    </div>
  );
}
