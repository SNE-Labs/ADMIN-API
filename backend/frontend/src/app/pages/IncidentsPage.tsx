import { useQuery } from '@tanstack/react-query';
import { StatusBadge } from '../components/StatusBadge';
import { DataTable } from '../components/DataTable';
import { fetchIncidentsData } from '../data/mock-data';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export function IncidentsPage() {
  const { data: incidents = [], isLoading, error, refetch } = useQuery({
    queryKey: ['incidents'],
    queryFn: fetchIncidentsData,
    refetchInterval: 60000, // Refetch every minute
  });
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Incidents</h1>
          <p className="text-text-secondary">Incident tracking and postmortem management</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-3 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="px-4 py-2 bg-text-primary text-bg-base rounded-lg font-medium hover:bg-text-primary/90 transition-colors">
            Create Incident
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-status-error">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Failed to load incidents data</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Please check your authentication or try again later.
          </p>
        </div>
      )}

      {/* Incidents Table */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <DataTable
          columns={[
            { key: 'id', label: 'ID', width: '120px' },
            { key: 'title', label: 'Title', width: '300px' },
            { key: 'severityBadge', label: 'Severity', width: '100px' },
            { key: 'statusBadge', label: 'Status', width: '120px' },
            { key: 'created', label: 'Created', width: '180px' },
            { key: 'impact_requests', label: 'Requests', width: '100px', align: 'right' },
            { key: 'impact_users', label: 'Users', width: '100px', align: 'right' },
          ]}
          data={incidents.map(incident => ({
            ...incident,
            id: <code className="font-mono text-xs">{incident.id}</code>,
            severityBadge: (
              <StatusBadge
                status={incident.severity === 'high' ? 'error' : incident.severity === 'medium' ? 'warning' : 'info'}
              >
                {incident.severity}
              </StatusBadge>
            ),
            statusBadge: <StatusBadge status={incident.status as any}>{incident.status}</StatusBadge>,
          }))}
          isLoading={isLoading}
        />
      </div>

      {/* Example Incident Detail (static) */}
      <div className="bg-bg-elevated border border-border-default rounded-lg p-6 space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <code className="text-text-primary font-mono">inc_001</code>
              <StatusBadge status="open" size="md">Open</StatusBadge>
              <StatusBadge status="error" size="md">High Severity</StatusBadge>
            </div>
            <h2 className="text-xl font-semibold text-text-primary">Indexer Connection Timeouts</h2>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="bg-bg-overlay border border-border-default rounded-lg p-4">
            <div className="text-sm text-text-secondary mb-1">Created</div>
            <div className="text-text-primary">2026-01-04 12:00</div>
          </div>
          <div className="bg-bg-overlay border border-border-default rounded-lg p-4">
            <div className="text-sm text-text-secondary mb-1">Duration</div>
            <div className="text-text-primary">3h 23m</div>
          </div>
          <div className="bg-bg-overlay border border-border-default rounded-lg p-4">
            <div className="text-sm text-text-secondary mb-1">Affected Requests</div>
            <div className="text-text-primary">342</div>
          </div>
          <div className="bg-bg-overlay border border-border-default rounded-lg p-4">
            <div className="text-sm text-text-secondary mb-1">Affected Users</div>
            <div className="text-text-primary">23</div>
          </div>
        </div>

        <div>
          <h3 className="font-medium text-text-primary mb-3">Timeline</h3>
          <div className="space-y-3">
            <div className="flex gap-4">
              <div className="text-sm text-text-muted font-mono w-32">12:00:00</div>
              <div className="flex-1 p-3 bg-bg-overlay border border-border-default rounded-lg">
                <div className="text-sm text-text-primary">Incident detected: Multiple timeouts on indexer connections</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-sm text-text-muted font-mono w-32">12:15:00</div>
              <div className="flex-1 p-3 bg-bg-overlay border border-border-default rounded-lg">
                <div className="text-sm text-text-primary">Investigation started by ops team</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-sm text-text-muted font-mono w-32">12:45:00</div>
              <div className="flex-1 p-3 bg-bg-overlay border border-border-default rounded-lg">
                <div className="text-sm text-text-primary">Root cause identified: Database connection pool exhaustion</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-medium text-text-primary mb-3">Postmortem Fields</h3>
          <div className="space-y-3">
            <div className="bg-bg-overlay border border-border-default rounded-lg p-4">
              <div className="text-sm text-text-secondary mb-2">Root Cause</div>
              <div className="text-text-primary">Indexer database connection pool reached maximum capacity due to long-running queries</div>
            </div>
            <div className="bg-bg-overlay border border-border-default rounded-lg p-4">
              <div className="text-sm text-text-secondary mb-2">Mitigation</div>
              <div className="text-text-primary">Increased connection pool size and added query timeout limits</div>
            </div>
            <div className="bg-bg-overlay border border-border-default rounded-lg p-4">
              <div className="text-sm text-text-secondary mb-2">Prevention</div>
              <div className="text-text-primary">Implementing connection pool monitoring alerts and query performance profiling</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
