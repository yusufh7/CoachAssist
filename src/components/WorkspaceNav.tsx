import { Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, Library, CalendarRange, User, NotebookPen } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { to: '/', label: 'Workspace', icon: LayoutDashboard },
  { to: '/sessions', label: 'My sessions', icon: ClipboardList },
  { to: '/library', label: 'Practices', icon: Library },
  { to: '/block', label: 'Training blocks', icon: CalendarRange },
  { to: '/journal', label: 'Journal', icon: NotebookPen },
  { to: '/account', label: 'My account', icon: User },
];

export default function WorkspaceNav() {
  return (
    <aside className="no-print bg-sidebar text-sidebar-foreground z-20 flex items-center lg:items-stretch lg:flex-col lg:w-60 lg:h-dvh lg:fixed lg:inset-y-0">
      <Link to="/" aria-label="CoachAssist workspace" className="shrink-0 flex items-center gap-3 pl-4 pr-2 py-3 lg:px-5 lg:pt-6 lg:pb-5 rounded-md focus-visible:outline-sidebar-foreground">
        <img src="/lovable-uploads/b4a0b5e5-23bc-4b9f-ae3c-403ab58e1cc3.png" alt="" className="w-10 h-10 object-contain bg-card rounded-md p-1" />
        <span className="hidden lg:inline font-heading text-xl font-semibold">CoachAssist</span>
      </Link>
      <nav aria-label="Main navigation" className="flex-1 min-w-0 flex lg:flex-col gap-1 px-2 lg:px-3 py-2 overflow-x-auto">
        {items.map(item => (
          <NavLink
            key={item.to}
            end={item.to === '/'}
            to={item.to}
            className={({ isActive }) => cn(
              'shrink-0 inline-flex items-center gap-2 min-h-11 px-3 rounded-md text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-sidebar-foreground hover:bg-sidebar-accent',
              isActive ? 'bg-sidebar-accent text-sidebar-foreground border-b-2 lg:border-b-0 lg:border-l-4 border-warning' : 'text-sidebar-foreground/75 hover:text-sidebar-foreground',
            )}
          >
            <item.icon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <p className="hidden lg:block px-6 pb-8 text-sm text-sidebar-foreground/60">Your next session starts here.</p>
    </aside>
  );
}
