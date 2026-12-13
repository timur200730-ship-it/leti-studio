import { useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowRight, BookOpen, ChevronDown, Disc3, Download, Headphones, Menu, Pause, Play, Search, Sparkles, Users, X } from "lucide-react";
import { characters, tracks } from "./content";

type Section = "home" | "music" | "stories" | "characters" | "world" | "video" | "book" | "about";

const nav: { id: Section; label: string }[] = [
  { id: "music", label: "Музыка" },
  { id: "stories", label: "Истории" },
  { id: "characters", label: "Герои" },
  { id: "world", label: "Общий мир" },
  { id: "video", label: "Видеомир" },
  { id: "book", label: "Книга" },
];

export default function App() {
  const [active, setActive] = useState<Section>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<(typeof characters)[number] | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const selectedTrack = tracks.find((track) => track.id === currentTrack) ?? null;
  const filteredTracks = useMemo(
    () => tracks.filter((track) => track.title.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const go = (section: Section) => {
    setActive(section);
    setMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  const playTrack = (id: string) => {
    const track = tracks.find((item) => item.id === id);
    if (!track?.audioUrl) {
      setCurrentTrack(id);
      setPlaying(false);
      return;
    }
    if (currentTrack === id && playing) {
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }
    setCurrentTrack(id);
    setPlaying(true);
    window.setTimeout(() => { void audioRef.current?.play(); }, 0);
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); go("home"); }}>
          <img className="brand-logo" src="/assets/brand/leti-wings-logo.png" alt="ЛеТИ" />
          <span className="brand-name brand-universe">UNIVERSE</span>
        </a>
        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          {nav.map((item) => <button key={item.id} className={active === item.id ? "nav-link active" : "nav-link"} onClick={() => go(item.id)}>{item.label}</button>)}
          <button className="nav-about" onClick={() => go("about")}>О проекте</button>
        </nav>
        <button className="menu-toggle" aria-label="Открыть меню" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-art">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-light" />
            <img className="hero-emblem" src="/assets/brand/leti-wings-logo.png" alt="ЛеТИ — крылья и звезда" />
            <div className="hero-caption"><span className="eyebrow">МУЗЫКА · ИСТОРИИ · ЧУВСТВА</span><span className="caption-line" /></div>
          </div>
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14} /> АВТОРСКИЙ МИР ЛЕTИ</div>
            <h1>Некоторые истории<br /><em>невозможно рассказать</em><br />одной песней.</h1>
            <p>Музыка, герои и истории, которые продолжаются за пределами звучания.</p>
            <div className="hero-actions">
              <button className="button button-gold" onClick={() => go("music")}><Headphones size={17} /> Слушать музыку</button>
              <button className="button button-ghost" onClick={() => go("stories")}>Открыть истории <ArrowRight size={16} /></button>
            </div>
            <div className="hero-footnote"><span className="tiny-star">✦</span> С верой в каждого</div>
          </div>
          <button className="scroll-cue" onClick={() => go("music")}><span>ЛИСТАТЬ ДАЛЬШЕ</span><ArrowDown size={16} /></button>
        </section>

        <section className="section music-section" id="music">
          <div className="section-heading">
            <div><span className="eyebrow">ЗВУКОВАЯ ВСЕЛЕННАЯ</span><h2>Музыка ЛеТИ</h2><p>Каждая композиция — отдельная история.</p></div>
            <span className="section-index">01 / MUSIC</span>
          </div>
          <div className="music-toolbar"><div className="catalog-note"><Disc3 size={16} /> Музыкальный каталог</div><label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти песню" /></label></div>
          <div className="track-grid">
            {filteredTracks.map((track, index) => <article className="track-card" key={track.id}>
              <div className={`cover-art cover-${index % 4}`}>{track.cover ? <img className="track-cover-image" src={track.cover} alt={`Обложка песни «${track.title}»`} loading="lazy" /> : <><span className="cover-monogram">Л</span><span className="cover-orbit" /><span className="cover-label">ЛЕTИ · MUSIC</span></>}<button className="cover-play" aria-label={`Открыть ${track.title}`} onClick={() => playTrack(track.id)}><Play size={18} fill="currentColor" /></button></div>
              <div className="track-info"><div><h3>{track.title}</h3><span>{track.mood}</span></div><span className="coming-soon">СКОРО</span></div>
            </article>)}
          </div>
          <div className="section-note"><span className="note-dot" /> Каталог готовится к публикации. Аудиозаписи и скачивание появятся после загрузки утверждённых мастер-файлов.</div>
        </section>

        <section className="section story-section" id="stories">
          <div className="section-heading">
            <div><span className="eyebrow">ЗА ПРЕДЕЛАМИ МУЗЫКИ</span><h2>Истории продолжаются</h2><p>У каждой песни есть мир. У каждого мира — свои герои.</p></div>
            <span className="section-index">02 / STORIES</span>
          </div>
          <div className="story-feature">
            <div className="story-visual"><div className="story-sun" /><div className="story-figure figure-a" /><div className="story-figure figure-b" /><span className="visual-word">STORIES</span></div>
            <div className="story-copy"><span className="eyebrow">МУЗЫКАЛЬНАЯ ИСТОРИЯ</span><h3>«Не случайно»<br /><em>История, которая начинается со встречи.</em></h3><p>Отдельная сюжетная линия внутри вселенной ЛеТИ. Она будет развиваться самостоятельно и пересекаться с общим миром только там, где это действительно важно для героев.</p><button className="story-track-link" onClick={() => { go("music"); setQuery("Не случайно"); }}>Найти песню в каталоге <ArrowRight size={14} /></button></div>
          </div>
        </section>

        <section className="section characters-section" id="characters">
          <div className="section-heading"><div><span className="eyebrow">ТЕ, КТО ДЕЛАЕТ ИСТОРИИ ЖИВЫМИ</span><h2>Герои ЛеТИ</h2><p>У каждого — собственный характер и своя история.</p></div><span className="section-index">03 / CHARACTERS</span></div>
          <div className="character-grid">
            {characters.map((character, index) => <article className={`character-card character-${index % 4}`} key={character.id} onClick={() => setSelectedCharacter(character)} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelectedCharacter(character); }}><div className="character-portrait">{character.portrait ? <img src={character.portrait} alt={`Портрет ${character.name}`} /> : <span>{character.initials}</span>}<i>{String(index + 1).padStart(2, "0")}</i></div><div className="character-meta"><h3>{character.name}</h3><span>{character.note}</span><small className="profile-link">Читать историю <ArrowRight size={12} /></small></div></article>)}
          </div>
          <div className="section-note">Биографии Тима и Леи перенесены из авторского первоисточника. Для остальных героев указаны подтверждённые сюжетные темы.</div>
        </section>

        <section className="section world-section" id="world">
          <div className="world-panel"><span className="eyebrow">ОБЩИЙ МИР</span><h2>Истории могут пересекаться.<br /><em>Судьбы — менять друг друга.</em></h2><p>Общий мир объединяет только те сюжетные линии, которые действительно связаны. Самостоятельные истории сохраняют собственную целостность.</p><div className="world-constellation"><span className="node node-center">ЛеТИ</span><span className="node node-one">Лея</span><span className="node node-two">Тим</span><span className="node node-three">?</span><span className="node node-four">?</span><i className="connection c1" /><i className="connection c2" /><i className="connection c3" /><i className="connection c4" /></div><span className="coming-label">КАРТА СВЯЗЕЙ БУДЕТ ДОПОЛНЕНА</span></div>
        </section>

        <section className="section video-section" id="video">
          <div className="section-heading"><div><span className="eyebrow">ВИЗУАЛЬНОЕ ПРОДОЛЖЕНИЕ</span><h2>Видеомир</h2><p>Клипы, визуальные истории и короткие фильмы.</p></div><span className="section-index">04 / VIDEO</span></div>
          <div className="video-placeholder"><div className="video-play"><Play fill="currentColor" /></div><span className="eyebrow">КАЖДАЯ ИСТОРИЯ МОЖЕТ СТАТЬ КИНО</span><h3>Скоро на экране</h3></div>
        </section>

        <section className="book-bridge" id="book"><div className="book-symbol"><BookOpen size={34} /></div><div><span className="eyebrow">ОТДЕЛЬНЫЙ ЛИТЕРАТУРНЫЙ ПРОЕКТ</span><h2>364 шага к себе</h2><p>Самостоятельная книга и отдельное приложение. Открыть собственный мир произведения.</p></div><a className="button button-ghost" href="https://364-shagov-k-sebe.vercel.app" target="_blank" rel="noreferrer">Перейти к книге <ArrowRight size={16} /></a></section>

        <section className="about-section" id="about"><span className="eyebrow">АВТОРСКИЙ ПРОЕКТ</span><h2>ЛеТИ</h2><p>Музыка. Истории. Жизнь.</p><span className="about-motto">Некоторые истории невозможно рассказать одной песней.</span></section>
      </main>

      <footer className="footer"><span>© ЛеТИ · LETI UNIVERSE</span><span>С верой в каждого</span><a href="#home" onClick={(event) => { event.preventDefault(); go("home"); }}>Наверх ↑</a></footer>

      {selectedCharacter && <div className="profile-backdrop" onClick={() => setSelectedCharacter(null)}><section className="profile-dialog" role="dialog" aria-modal="true" aria-label={`Профиль героя ${selectedCharacter.name}`} onClick={(event) => event.stopPropagation()}><button className="profile-close" onClick={() => setSelectedCharacter(null)} aria-label="Закрыть"><X /></button><div className="profile-kicker eyebrow">ГЕРОИ ЛЕTИ · ДОСЬЕ ПЕРСОНАЖА</div>{selectedCharacter.portrait ? <img className="profile-portrait" src={selectedCharacter.portrait} alt={`Портрет ${selectedCharacter.name}`} /> : <div className="profile-initial">{selectedCharacter.initials}</div>}<h2>{selectedCharacter.name}</h2><h3 className="profile-tagline">{selectedCharacter.tagline}</h3><div className="profile-focus"><span>ТЕМА ИСТОРИИ</span><p>{selectedCharacter.focus}</p></div>{selectedCharacter.bio?.length ? <div className="profile-biography">{selectedCharacter.bio.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div> : <div className="profile-coming"><p>В авторском описании этот герой представлен через свою роль в общей вселенной и ключевую тему будущей истории. Полная биография будет добавлена после её утверждения.</p><span className="coming-label">САМОСТОЯТЕЛЬНАЯ ИСТОРИЯ В РАЗРАБОТКЕ</span></div>}</section></div>}
      {selectedTrack && <div className="player-bar"><div className="player-track"><span className="player-thumb">Л</span><div><b>{selectedTrack.title}</b><small>{selectedTrack.audioUrl ? "ЛеТИ" : "Аудиозапись готовится"}</small></div></div><div className="player-controls"><button disabled={!selectedTrack.audioUrl} onClick={() => { if (playing) audioRef.current?.pause(); else void audioRef.current?.play(); setPlaying(!playing); }}>{playing ? <Pause /> : <Play />}</button><span className="player-status">{selectedTrack.audioUrl ? (playing ? "Воспроизведение" : "Пауза") : "Скоро"}</span></div><button className="player-close" onClick={() => { audioRef.current?.pause(); setCurrentTrack(null); setPlaying(false); }} aria-label="Закрыть плеер"><X size={17} /></button><audio ref={audioRef} src={selectedTrack.audioUrl} onEnded={() => setPlaying(false)} /></div>}
    </div>
  );
}