import { useEffect, useState } from 'react';
import { useApi } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { BarChart3, Flag, Loader2, Settings, Tag, Users } from 'lucide-react';

type Tab = 'stages' | 'lost-reasons' | 'teams' | 'tags' | 'scoring' | 'settings';

const tabs: { id: Tab; label: string; icon: typeof Flag }[] = [
  { id: 'stages', label: 'Stages', icon: Flag },
  { id: 'lost-reasons', label: 'Lost Reasons', icon: Flag },
  { id: 'teams', label: 'Teams', icon: Users },
  { id: 'tags', label: 'Tags', icon: Tag },
  { id: 'scoring', label: 'Scoring', icon: BarChart3 },
  { id: 'settings', label: 'General Settings', icon: Settings },
];

const CrmSettings = ({ api }: { api: ReturnType<typeof useApi>['api'] }) => {
  const [tab, setTab] = useState<Tab>('stages');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<Record<Tab, Record<string, any>[]>>({
    stages: [],
    'lost-reasons': [],
    teams: [],
    tags: [],
    scoring: [],
    settings: [],
  });
  const { toast } = useToast();

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const [stages, lostReasons, teams, tags, scoring, settings] = await Promise.all([
          api.get('/api/crm/stages'),
          api.get('/api/crm/lost-reasons'),
          api.get('/api/crm/teams'),
          api.get('/api/crm/tags'),
          api.get('/api/crm/scoring-frequencies'),
          api.get('/api/crm/settings'),
        ]);
        if (!active) return;
        setData({
          stages: stages?.data ?? [],
          'lost-reasons': lostReasons?.data ?? [],
          teams: teams?.data ?? [],
          tags: tags?.data ?? [],
          scoring: scoring?.data ?? [],
          settings: settings?.data ?? [],
        });
      } catch (err) {
        if (active) {
          toast({
            title: 'Error',
            description: err instanceof Error ? err.message : 'Failed to load CRM settings',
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

  const currentItems = data[tab];

  return (
    <Card>
      <CardHeader><CardTitle>CRM Settings</CardTitle></CardHeader>
      <CardContent>
        <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {tabs.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant={tab === id ? 'primary' : 'outline'}
              onClick={() => setTab(id)}
              className="w-full justify-start"
            >
              <Icon className="h-4 w-4" />
              {label}
              <span className="ml-auto text-xs opacity-70">{data[id].length}</span>
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading settings...
          </div>
        ) : currentItems.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">No {tabs.find((item) => item.id === tab)?.label.toLowerCase()} configured yet.</p>
        ) : (
          <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
            {currentItems.map((item, index) => (
              <li key={item.id ?? index} className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="font-medium text-slate-800 dark:text-slate-100">{item.name ?? item.label ?? `Item ${index + 1}`}</span>
                {item.color && (
                  <span className="text-xs text-slate-500">{String(item.color)}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default CrmSettings;
