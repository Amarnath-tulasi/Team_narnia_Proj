import { Atom, BookOpen, Compass, Gamepad2 } from 'lucide-react';

const icons = { play: Gamepad2, learn: BookOpen, experiment: Atom, explore: Compass };

export default function WorldMark({ world }) {
  const Icon = icons[world.id];
  return (
    <span className={`world-mark mark-${world.id}`} style={{ '--ink': world.accent }} aria-hidden="true">
      <Icon size={22} strokeWidth={1.6} />
    </span>
  );
}
