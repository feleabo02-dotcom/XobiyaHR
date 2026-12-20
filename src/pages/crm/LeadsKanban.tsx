import { useMemo, useState, type ChangeEvent } from 'react';
import { useApi } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/components/ui/use-toast';
import { CheckCircle2, Eye, Flag, Plus, Redo2, Search } from 'lucide-react';

interface LeadsKanbanProps {
  leads: Record<string, any>[];
  onRowAction: (action: 'convert' | 'mark-won' | 'mark-lost' | 'restore', lead: Record<string, any>) => Promise<void>;
  api: ReturnType<typeof useApi>['api'];
  onLeadsChanged?: () => void;
}

const LeadsKanban = ({ leads, onRowAction, api, onLeadsChanged }: LeadsKanbanProps) => {
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState({ name: '', email: '', expected_revenue: '' });
  const { toast } = useToast();

  const visibleLeads = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return leads;
    return leads.filter((lead) =>
      [lead.name, lead.email, lead.contact_name].some((value) =>
        String(value ?? '').toLowerCase().includes(term),
      ),
    );
  }, [leads, search]);

  const toggleSelect = (leadId: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(leadId)) next.delete(leadId);
      else next.add(leadId);
      return next;
    });
  };

  const toggleSelectAll = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) setSelectedIds(new Set(visibleLeads.map((lead) => Number(lead.id))));
    else setSelectedIds(new Set());
  };

  const runBulkAction = async (action: 'convert' | 'mark-won' | 'mark-lost' | 'restore') => {
    if (selectedIds.size === 0) {
      toast({ title: 'No leads selected', description: 'Select at least one lead first.', variant: 'destructive' });
      return;
    }
    const lostReasonId = action === 'mark-lost' ? window.prompt('Reason ID for lost leads (optional)') : null;
    let succeeded = 0;
    for (const id of selectedIds) {
      const lead = leads.find((item) => Number(item.id) === id);
      if (!lead) continue;
      try {
        if (action === 'mark-lost' && lostReasonId !== null && lostReasonId.trim() !== '') {
          await api.post(`/api/crm/leads/${id}/mark-lost`, { lost_reason_id: lostReasonId });
        } else {
          await onRowAction(action, lead);
        }
        succeeded += 1;
      } catch {
        // Continue with the remaining selected leads.
      }
    }
    setSelectedIds(new Set());
    onLeadsChanged?.();
    toast({ title: `${succeeded} lead(s) updated`, description: `Bulk ${action.replace('-', ' ')} completed.` });
  };

  const handleRowAction = async (action: 'convert' | 'mark-won' | 'mark-lost' | 'restore', lead: Record<string, any>) => {
    try {
      await onRowAction(action, lead);
      onLeadsChanged?.();
    } catch (err) {
      toast({
        title: `Could not ${action.replace('-', ' ')} lead`,
        description: err instanceof Error ? err.message : undefined,
        variant: 'destructive',
      });
    }
  };

  const createLead = async () => {
    if (!draft.name.trim()) {
      toast({ title: 'Name is required', variant: 'destructive' });
      return;
    }
    try {
      await api.post('/api/crm/leads', {
        name: draft.name.trim(),
        email: draft.email.trim() || null,
        expected_revenue: Number(draft.expected_revenue) || 0,
      });
      setDraft({ name: '', email: '', expected_revenue: '' });
      setShowForm(false);
      onLeadsChanged?.();
      toast({ title: 'Lead created' });
    } catch (err) {
      toast({ title: 'Could not create lead', description: err instanceof Error ? err.message : undefined, variant: 'destructive' });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leads Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-2">
          <div className="relative min-w-[200px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search leads by name, email, or contact" placeholder="Search leads by name, email, or contact"
              className="pl-9"
            />
          </div>
          <Button variant="primary" onClick={() => setShowForm((value) => !value)}>
            <Plus className="h-4 w-4" /> New Lead
          </Button>
          <Button variant="secondary" onClick={() => runBulkAction('convert')}>
            Convert {selectedIds.size > 0 && `(${selectedIds.size})`}
          </Button>
          <Button variant="secondary" onClick={() => runBulkAction('mark-won')}>
            <CheckCircle2 className="h-4 w-4" /> Won {selectedIds.size > 0 && `(${selectedIds.size})`}
          </Button>
          <Button variant="secondary" onClick={() => runBulkAction('mark-lost')}>
            <Flag className="h-4 w-4" /> Lost {selectedIds.size > 0 && `(${selectedIds.size})`}
          </Button>
          <Button variant="secondary" onClick={() => runBulkAction('restore')}>
            <Redo2 className="h-4 w-4" /> Restore {selectedIds.size > 0 && `(${selectedIds.size})`}
          </Button>
        </div>

        {showForm && (
          <div className="mb-4 grid gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-700 sm:grid-cols-3">
            <Input
              value={draft.name}
              onChange={(event) => setDraft((prev) => ({ ...prev, name: event.target.value }))}
              placeholder="Lead name"
              aria-label="Lead name"
            />
            <Input
              value={draft.email}
              onChange={(event) => setDraft((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="Email"
              aria-label="Email"
            />
            <Input
              value={draft.expected_revenue}
              onChange={(event) => setDraft((prev) => ({ ...prev, expected_revenue: event.target.value }))}
              placeholder="Expected revenue"
              aria-label="Expected revenue"
              type="number"
            />
            <div className="sm:col-span-3 flex gap-2">
              <Button onClick={createLead}>Save lead</Button>
              <Button variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </div>
        )}

        {visibleLeads.length === 0 ? (
          <div className="flex h-48 items-center justify-center rounded-lg bg-slate-50 text-sm text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
            No leads found. Create your first lead to get started.
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell>
                    <input
                      type="checkbox"
                      aria-label="Select all visible leads"
                      checked={selectedIds.size > 0 && selectedIds.size === visibleLeads.length}
                      onChange={toggleSelectAll}
                      className="cursor-pointer"
                    />
                  </TableCell>
                  <TableCell>Lead</TableCell>
                  <TableCell>Stage</TableCell>
                  <TableCell>Probability</TableCell>
                  <TableCell>Expected Value</TableCell>
                  <TableCell>Contact</TableCell>
                  <TableCell className="text-right">Actions</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleLeads.map((lead) => (
                  <TableRow key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                    <TableCell>
                      <input
                        type="checkbox"
                        aria-label={`Select ${lead.name ?? 'lead'}`}
                        checked={selectedIds.has(Number(lead.id))}
                        onChange={() => toggleSelect(Number(lead.id))}
                        className="cursor-pointer"
                      />
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-slate-800 dark:text-slate-100">{lead.name || 'Unknown'}</div>
                      <div className="text-xs text-slate-500">{lead.email || ''}</div>
                    </TableCell>
                    <TableCell>{lead.stage?.name || 'New'}</TableCell>
                    <TableCell><Badge variant="secondary">{lead.probability || 0}%</Badge></TableCell>
                    <TableCell>${Number(lead.expected_revenue || 0).toLocaleString()}</TableCell>
                    <TableCell>{lead.contact_name || lead.email || '—'}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="link" size="sm" onClick={() => handleRowAction('convert', lead)}>Convert</Button>
                      <Button variant="link" size="sm" onClick={() => handleRowAction('mark-won', lead)} title="Mark as won"><Eye className="inline h-3 w-3" /> Won</Button>
                      <Button variant="link" size="sm" onClick={() => handleRowAction('mark-lost', lead)}>Lost</Button>
                      <Button variant="link" size="sm" onClick={() => handleRowAction('restore', lead)}>Restore</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="mt-4 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
              <span>{visibleLeads.length} of {leads.length} leads displayed</span>
              <Badge>{selectedIds.size} selected</Badge>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default LeadsKanban;
