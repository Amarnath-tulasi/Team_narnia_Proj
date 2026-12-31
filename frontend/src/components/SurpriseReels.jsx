import { useEffect, useRef, useState } from 'react';
import { WORLDS } from '../data/worlds';
import WorldMark from './WorldMark';

export function discoveryWorld(item) {
  const aliases = { blue: 'play', green: 'learn', purple: 'experiment', bronze: 'explore' };
  return aliases[item?.accent] || item?.accent;
}

function reelTargets(winner, jackpot) {
  if (jackpot) return [winner, winner, winner];
  const others = WORLDS.map((_, index) => index).filter(index => index !== winner);
  const [left] = others.splice(Math.floor(Math.random() * others.length), 1);
  return [left, winner, others[Math.floor(Math.random() * others.length)]];
}

export default function SurpriseReels({ item, onFinish }) {
  const [landed, setLanded] = useState(false);
  const tracks = useRef([]);
  const result = useRef(null);
  useEffect(() => { result.current = item; }, [item]);

  useEffect(() => {
    let start;
    let landing;
    let stops;
    let revealTime;
    let frame;
    const count = WORLDS.length;
    // Positions are measured in symbols. Loop until the API has picked a world.
    function spin(now) {
      start ??= now;
      const elapsed = now - start;
      if (elapsed >= 480 && result.current && !stops) {
        const winner = WORLDS.findIndex(w => w.id === discoveryWorld(result.current));
        const targets = reelTargets(winner, result.current.jackpot);
        landing = elapsed;
        stops = tracks.current.map((_, i) => {
          const position = elapsed / 72 + i;
          const end = targets[i] + count * Math.ceil((position + 2 + i - targets[i]) / count);
          return { position, end, duration: 540 + 175 * i };
        });
      }
      tracks.current.forEach((track, i) => {
        let position = elapsed / 72 + i;
        if (stops) {
          const stop = stops[i];
          const p = Math.min(1, (elapsed - landing) / stop.duration);
          position = stop.end - (stop.end - stop.position) * (1 - p) ** 2;
        }
        track.style.transform = `translateY(-${(position % count) * 100 / (count + 1)}%)`;
      });
      if (stops && elapsed - landing >= stops[2].duration) {
        if (revealTime === undefined) {
          revealTime = elapsed;
          setLanded(true);
        }
        if (elapsed - revealTime >= (result.current.jackpot ? 1150 : 520)) return onFinish();
      }
      frame = requestAnimationFrame(spin);
    }
    frame = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(frame);
  }, [onFinish]);

  const jackpot = landed && item?.jackpot;
  return (
    <div className="reel-machine" role="status" data-jackpot={jackpot}>
      <h2 id="portal-relic-title">{jackpot ? 'Curiosity Jackpot' : 'The Curiosity Machine'}</h2>
      {jackpot && (
        <div aria-hidden="true" className="jackpot-sparks">
          {Array.from({ length: 30 }, (_, i) => (
            <i key={i} style={{ '--angle': i * 137.5 + 'deg', '--delay': (i % 5) * 55 + 'ms',
              '--reach': 105 + (i % 7) * 14 + 'px' }} />
          ))}
        </div>
      )}
      <div className="reel-case" aria-hidden="true">
        {[0, 1, 2].map(i => (
          <div className="reel-window" key={i}>
            <div ref={el => { tracks.current[i] = el; }}>
              {[...WORLDS, WORLDS[0]].map((world, j) => (
                <div className="reel-symbol" key={j}>
                  <WorldMark world={world} />
                  {world.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p>{landed ? WORLDS.find(w => w.id === discoveryWorld(item))?.realm : 'Watch the middle reel…'}</p>
    </div>
  );
}
