import { createContext, useContext, useEffect, useState } from 'react';
import { Archive, ArrowUpRight, Bookmark, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WORLDS } from '../data/worlds';
import GameVisual from './GameVisual';
import TopicVisual from './TopicVisual';
import DiscoveryVisual from './DiscoveryVisual';
import './machine.css';

const storageKey = 'the-curiosity-machine-cabinet-v1';
const Cabinet = createContext(null);

function readCabinet() {
  try {
    const entries = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return entries.filter(entry =>
      typeof entry?.title === 'string' && typeof entry.url === 'string' &&
      /^(https?:\/\/|\/topics\/\d+$)/i.test(entry.url) &&
      WORLDS.some(w => w.id === entry.world)
    );
  } catch {
    return [];
  }
}

export function CabinetProvider({ children }) {
  const [items, setItems] = useState(readCabinet);
  const [temporary, setTemporary] = useState(false);

  useEffect(() => {
    function sync(event) {
      if (!event.key || event.key === storageKey) setItems(readCabinet());
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function toggle(entry) {
    const next = items.some(i => i.url === entry.url)
      ? items.filter(i => i.url !== entry.url)
      : [entry, ...items];
    setItems(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }

  return (
    <Cabinet.Provider value={{ items, toggle, temporary }}>
      {children}
      {temporary && <p role="status" className="fixed bottom-3 left-3 z-[80] rounded-lg bg-amber-100 p-3 text-slate-950">Storage unavailable. Changes will last until you refresh.</p>}
    </Cabinet.Provider>
  );
}

export function CabinetLink({ mobile = false }) {
  const { items } = useContext(Cabinet);
  return (
    <Link to="/cabinet" title="My Curiosity Cabinet" aria-label={`My Curiosity Cabinet, ${items.length} saved`}
      className="flex items-center gap-2 py-2 font-display text-xs uppercase tracking-wider text-[var(--gold)]">
      <Archive size={18} />
      <span className={mobile ? '' : 'hidden xl:inline'}>Cabinet</span>
      {items.length > 0 && <span className="font-mono">{items.length}</span>}
    </Link>
  );
}

export function SaveButton({ world, url, title, description, compact = false, className = '' }) {
  const { items, toggle } = useContext(Cabinet);
  const saved = items.some(i => i.url === url);
  const label = saved ? 'Remove from Cabinet' : 'Save to Cabinet';
  return (
    <button type="button" className={`cabinet-save ${className}`} aria-pressed={saved}
      aria-label={`${label} — ${title}`} title={label} onClick={() => toggle({ world, title, url, description })}>
      {saved ? <Check size={17} /> : <Bookmark size={17} />}
      {!compact && (saved ? 'Saved in Cabinet' : label)}
    </button>
  );
}

function Flashcards({ entries, world }) {
  const [position, setPosition] = useState(0);
  const index = Math.min(position, entries.length - 1);
  const entry = entries[index];
  if (!entry) return <p className="pt-5 text-sm">This drawer is empty.</p>;

  const move = delta => setPosition((index + delta + entries.length) % entries.length);
  const action = { play: 'Play game', learn: 'Read article', experiment: 'Try experiment', explore: 'Visit site' };
  return (
    <div className="flashcards" onKeyDown={event => {
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    }}>
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Previous card" disabled={entries.length < 2} onClick={() => move(-1)}>
          <ChevronLeft size={20} />
        </button>
        <span className="font-mono text-xs tracking-widest" aria-live="polite" aria-atomic="true">
          {index + 1} / {entries.length}<span className="sr-only"> {entry.title}</span>
        </span>
        <button type="button" aria-label="Next card" disabled={entries.length < 2} onClick={() => move(1)}>
          <ChevronRight size={20} />
        </button>
      </div>
      <article className="cabinet-card">
        <div key={entry.url} className="card-face">
          <div className="overflow-hidden rounded-md" aria-hidden="true">
            {world.id === 'play' ? <GameVisual name={entry.title} />
              : world.id === 'learn' ? <TopicVisual title={entry.title} />
              : <DiscoveryVisual name={entry.title} accent={world.accent} />}
          </div>
          <h2 className="my-3 font-display text-xl font-bold">{entry.title}</h2>
          {typeof entry.description === 'string' && <p className="text-sm leading-relaxed">{entry.description}</p>}
        </div>
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-amber-900/25 pt-3">
          <a className="inline-flex items-center gap-2 text-sm font-bold" href={entry.url} target="_blank" rel="noopener noreferrer">
            {action[world.id]} <ArrowUpRight size={16} />
          </a>
          <SaveButton {...entry} compact />
        </div>
      </article>
    </div>
  );
}

export default function CabinetPage() {
  const { items } = useContext(Cabinet);
  const [open, setOpen] = useState(null);
  return (
    <section className="mx-auto max-w-3xl px-4 pb-20 pt-32 text-center">
      <p className="font-display text-xs uppercase tracking-[.3em] text-[var(--gold)]">Personal collection</p>
      <h1 className="my-4 font-display text-3xl sm:text-5xl">My Curiosity Cabinet</h1>
      <p className="mb-8 text-sm text-[var(--muted)]" role="status">
        {items.length ? `${items.length} saved in this browser` : 'Use the bookmark on any discovery to keep it here.'}
      </p>
      <div className="cabinet-frame">
        {WORLDS.map(world => {
          const entries = items.filter(i => i.world === world.id);
          const expanded = open === world.id;
          return (
            <div key={world.id}>
              <button type="button" className="drawer-front" aria-expanded={expanded}
                aria-controls={`drawer-${world.id}`} onClick={() => setOpen(expanded ? null : world.id)}>
                <span>{world.number}</span>
                <strong>{world.name}</strong>
                <span>{entries.length}</span>
              </button>
              <div hidden={!expanded} className="drawer-inside" id={`drawer-${world.id}`}>
                {expanded && <Flashcards entries={entries} world={world} />}
                <Link className="inline-block py-4 text-sm font-semibold underline underline-offset-4" to={world.route}>
                  Visit {world.realm}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
