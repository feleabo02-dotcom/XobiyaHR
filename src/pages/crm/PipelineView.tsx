import { useEffect, useState } from 'react';
import { useApi } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';

const stageColors: Record<string, { dot: string; value: string }> = {
  emerald: { dot: 'bg-emerald-500', value: 'text-emerald-600 dark:text-emerald-400' },
  blue: { dot: 'bg-blue-500', value: 'text-blue-600 dark:text-blue-400' },
  amber: { dot: 'bg-amber-500', value: 'text-amber-600 dark:text-amber-400' },
  rose: { dot: 'bg-rose-500', value: 'text-rose-600 dark:text-rose-400' },
  violet: { dot: 'bg-violet-500', value: 'text-violet-600 dark:text-violet-400' },
};

const PipelineView = ({ api }: { api: ReturnType<typeof useApi>['api'] }) => {
  const [stages, setStages] = useState<Record<string, any>[]>([]);
  const [leadsByStage, setLeadsByStage] = useState<Record<string, Record<string, any>[]>>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const [stagesData, leadsData] = await Promise.all([
          api.get('/api/crm/stages'),
          api.get('/api/crm/leads', { page: 1, per_page: 200, search: '' }),
        ]);
        if (!active) return;

        const stageList = stagesData?.data ?? [];
        const leads = leadsData?.data ?? [];
        const grouped: Record<string, Record<string, any>[]> = {};

        stageList.forEach((stage: Record<string, any>) => {
          grouped[String(stage.id)] = [];
        });
        leads.forEach((lead: Record<string, any>) => {
          const key = String(lead.stage_id ?? 'unknown');
          if (!grouped[key]) grouped[key] = [];
          grouped[key].push(lead);
        });

        setStages(stageList);
        setLeadsByStage(grouped);
      } catch (err) {
        if (active) {
          toast({
            title: 'Error',
            description: err instanceof Error ? err.message : 'Failed to load pipeline data',
            variant: 'destructive',
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadData();
    return () => { active = false; };
  }, [api, toast]);

  if (loading) {
    return <div className="h-64 w-full animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />;
  }

  if (stages.length === 0) {
    return (
      <Card>
        <CardHeader><CardTitle>Pipeline</CardTitle></CardHeader>
        <CardContent>
          <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            No pipeline stages configured. Add stages in CRM Settings.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader><CardTitle>Pipeline</CardTitle></CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {stages.map((stage) => {
            const stageLeads = leadsByStage[String(stage.id)] ?? [];
            const totalValue = stageLeads.reduce((sum, lead) => sum + Number(lead.expected_revenue || 0), 0);
            const wonCount = stageLeads.filter((lead) => lead.won_status === 'won').length;
            const color = stageColors[String(stage.color)] ?? stageColors.blue;
            return (
              <div key={stage.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-center justify-between border-b border-slate-200 p-3 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${color.dot}`} />
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-100">{stage.name || 'Stage'}</span>
                  </div>
                  <span className="text-xs text-slate-500">{stageLeads.length} leads · {wonCount} won</span>
                </div>
                <div className="space-y-2 p-3">
                  <p className={`text-lg font-semibold ${color.value}`}>${totalValue.toLocaleString()}</p>
                  {stageLeads.map((lead) => (
                    <div key={lead.id} className="rounded-md bg-slate-50 p-2 text-xs dark:bg-slate-900/40">
                      <div className="truncate font-medium text-slate-800 dark:text-slate-100">{lead.name || '—'}</div>
                      <div className={`${color.value} font-medium`}>{lead.probability || 0}%</div>
                      <div className="text-slate-500">${Number(lead.expected_revenue || 0).toLocaleString()}</div>
                    </div>
                  ))}
                  {stageLeads.length === 0 && (
                    <p className="py-4 text-center text-xs text-slate-400">No leads in this stage</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default PipelineView;
