import { Badge } from "@/components/ui/badge";
import { Clock, Users, Target } from 'lucide-react';
import type { SessionPlan, TeamInput } from '@/lib/sessionGenerator';

const SessionOverview = ({ sessionPlan, teamData }: { sessionPlan: SessionPlan; teamData: TeamInput }) => {
  const stats = [
    { icon: Clock, value: `${sessionPlan.duration} min`, label: 'Total time' },
    { icon: Users, value: teamData.playerCount, label: 'Players' },
    { icon: Target, value: sessionPlan.phases.length, label: 'Phases' },
  ];
  return (
    <div className="space-y-8">
      <dl className="grid grid-cols-3 border-y border-border divide-x divide-border">
        {stats.map(s => (
          <div key={s.label} className="py-5 px-3 sm:px-6">
            <dt className="flex items-center gap-2 text-sm text-muted-foreground"><s.icon className="w-4 h-4 text-primary" aria-hidden="true" />{s.label}</dt>
            <dd className="font-heading text-2xl sm:text-3xl font-semibold mt-1 tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="objectives-heading">
        <h2 id="objectives-heading" className="text-xl font-semibold mb-3">Session objectives</h2>
        <ul className="flex flex-wrap gap-2">
          {sessionPlan.objectives.map((objective, index) => (
            <li key={index}><Badge variant="outline" className="text-sm font-normal py-1">{objective}</Badge></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className="text-xl font-semibold mb-3">Session timeline</h2>
        <ol className="border-y border-border divide-y divide-border">
          {sessionPlan.phases.map((phase, index) => (
            <li key={index} className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <h3 className="font-semibold break-words">{phase.name}</h3>
                <p className="text-sm text-muted-foreground">{phase.activities.length} {phase.activities.length === 1 ? 'practice' : 'practices'}</p>
              </div>
              <span className="font-heading text-lg font-semibold tabular-nums shrink-0">{phase.duration} min</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

export default SessionOverview;
