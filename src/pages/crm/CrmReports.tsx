import { useEffect, useMemo, useState } from 'react';
import { useApi } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/components/ui/use-toast';

interface Filters {
  search: string;
  stage_id?: number;
  lost_reason_id?: number;
}

const CrmReports = ({ api }: { api: ReturnType<typeof useApi>['api'] }) => {
  const [leads, setLeads] = useState<Record<string, any>[]>([]);
  const [stages, setStages] = useState<Record<string, any>[]>([]);
  const [lostReasons, setLostReasons] = useState<Record<string, any>[]>([]);
  const [filters, setFilters] = useState<Filters>({ search: '' });
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const [leadsData, stagesData, lostReasonsData] = await Promise.all([
          api.get('/api/crm/leads', { page: 1, per_page: 1000, ...filters }),
          api.get('/api/crm/stages'),
          api.get('/api/crm/lost-reasons'),
        ]);
        if (!active) return;
        setLeads(leadsData?.data ?? []);
        setStages(stagesData?.data ?? []);
        setLostReasons(lostReasonsData?.data ?? []);
      } catch (err) {
        if (active) {
          toast({
            title: 'Error',
            description: err instanceof Error ? err.message : 'Failed to load CRM reports',
            variant: 'destructive',
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadData();
    return () => { active = false; };
  }, [api, filters, toast]);

  const metrics = useMemo(() => {
    const total = leads.length;
    const won = leads.filter((lead) => lead.won_status === 'won').length;
    const lost = leads.filter((lead) => lead.status === 'lost').length;
    const newLeads = leads.filter((lead) => lead.status === 'new').length;
    const totalValue = leads.reduce((sum, lead) => sum + Number(lead.expected_revenue || 0), 0);
    const pipelineValue = leads
      .filter((lead) => lead.won_status !== 'won')
      .reduce((sum, lead) => sum + Number(lead.expected_revenue || 0), 0);
    return {
      total,
      won,
      lost,
      newLeads,
      totalValue,
      pipelineValue,
      conversionRate: total ? ((won / total) * 100).toFixed(1) : '0.0',
    };
  }, [leads]);

  const stageDistribution = useMemo(() => {
    const maxCount = Math.max(1, ...stages.map((stage) =>
      leads.filter((lead) => String(lead.stage_id) === String(stage.id)).length,
    ));
    return stages.map((stage) => {
      const stageLeads = leads.filter((lead) => String(lead.stage_id) === String(stage.id));
      return {
        id: stage.id,
        name: stage.name,
        count: stageLeads.length,
        value: stageLeads.reduce((sum, lead) => sum + Number(lead.expected_revenue || 0), 0),
        percent: (stageLeads.length / maxCount) * 100,
      };
    });
  }, [leads, stages]);

  const lostReasonRows = useMemo(() => lostReasons.map((reason) => ({
    id: reason.id,
    name: reason.name,
    count: leads.filter((lead) =>
      String(lead.lost_reason_id) === String(reason.id) && lead.status === 'lost',
    ).length,
  })), [leads, lostReasons]);

  const metricCards = [
    { label: 'Total Leads', value: metrics.total.toLocaleString() },
    { label: 'New', value: metrics.newLeads.toLocaleString() },
    { label: 'Won', value: metrics.won.toLocaleString() },
    { label: 'Lost', value: metrics.lost.toLocaleString() },
    { label: 'Pipeline Value', value: `$${metrics.pipelineValue.toLocaleString()}` },
    { label: 'Conversion', value: `${metrics.conversionRate}%` },
  ];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>CRM Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {metricCards.map((card) => (
              <div key={card.label} className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{card.value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{card.label}</p>
              </div>
            ))}
          </div>

          <div className="mb-5 grid gap-3 sm:grid-cols-3">
            <Input
              value={filters.search}
              onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value }))}
              placeholder="Search leads"
              aria-label="Search leads"
            />
            <Select
              value={filters.stage_id ?? ''}
              onValueChange={(value) => setFilters((prev) => ({ ...prev, stage_id: value ? Number(value) : undefined }))}
              placeholder="All Stages"
            >
              <SelectTrigger aria-label="Filter by stage">
                <SelectValue />
                <SelectContent>
                  <SelectItem value="">All Stages</SelectItem>
                  {stages.map((stage) => (
                    <SelectItem key={stage.id} value={stage.id}>{stage.name}</SelectItem>
                  ))}
                </SelectContent>
              </SelectTrigger>
            </Select>
            <Select
              value={filters.lost_reason_id ?? ''}
              onValueChange={(value) => setFilters((prev) => ({ ...prev, lost_reason_id: value ? Number(value) : undefined }))}
              placeholder="All Reasons"
            >
              <SelectTrigger aria-label="Filter by lost reason">
                <SelectValue />
                <SelectContent>
                  <SelectItem value="">All Reasons</SelectItem>
                  {lostReasons.map((reason) => (
                    <SelectItem key={reason.id} value={reason.id}>{reason.name}</SelectItem>
                  ))}
                </SelectContent>
              </SelectTrigger>
            </Select>
          </div>

          {loading ? (
            <div className="h-64 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="mb-3 font-medium text-slate-700 dark:text-slate-200">Leads by Stage</h3>
                <div className="space-y-3">
                  {stageDistribution.map((stage) => (
                    <div key={stage.id}>
                      <div className="mb-1 flex justify-between text-xs text-slate-600 dark:text-slate-300">
                        <span>{stage.name}</span>
                        <span>{stage.count} · ${stage.value.toLocaleString()}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                        <div
                          className="h-2 rounded-full bg-blue-600"
                          style={{ width: `${stage.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  {stageDistribution.length === 0 && (
                    <p className="text-sm text-slate-500">No stage data available.</p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-medium text-slate-700 dark:text-slate-200">Lost Reason Analysis</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reason</TableHead>
                      <TableHead className="text-right">Leads</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lostReasonRows.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell>{row.name}</TableCell>
                        <TableCell className="text-right">{row.count}</TableCell>
                      </TableRow>
                    ))}
                    {lostReasonRows.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={2} className="text-center text-slate-500">No lost reasons configured.</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CrmReports;
