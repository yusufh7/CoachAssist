import { Suspense } from 'react';
import { Link, Outlet } from 'react-router-dom';
import WorkspaceNav from '@/components/WorkspaceNav';

export default function WorkspaceLayout() {
  return (
    <div className="min-h-dvh bg-background">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:top-3 focus:left-3 focus:bg-card focus:text-foreground focus:px-4 focus:py-2 focus:rounded-md focus:shadow-md">Skip to content</a>
      <WorkspaceNav />
      <div id="content" tabIndex={-1} className="lg:ml-60 outline-none">
        <Suspense fallback={<p role="status" className="p-8 text-muted-foreground">Loading…</p>}>
          <Outlet />
        </Suspense>
        <footer className="no-print max-w-6xl mx-auto px-5 sm:px-10 py-8 text-sm text-muted-foreground">
          <div className="border-t border-border pt-6">
            <p>CoachAssist · Football coaching guidance, not a substitute for your judgement.</p>
            <nav className="flex gap-4 mt-2" aria-label="Legal">
              <Link className="underline hover:text-primary py-2" to="/privacy">Privacy</Link>
              <Link className="underline hover:text-primary py-2" to="/terms">Terms</Link>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}
