import { useQuery } from '@tanstack/react-query';
import { fetchAuditLogData } from '../data/mock-data';
import { DataTable } from '../components/DataTable';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export function AuditLogPage() {
  const { data: auditLog = [], isLoading, error, refetch } = useQuery({
    queryKey: ['audit-log'],
    queryFn: fetchAuditLogData,
    refetchInterval: 60000, // Refetch every minute
  });
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Audit Log</h1>
          <p className="text-text-secondary">Complete audit trail of all administrative actions</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-3 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
            Filters
          </button>
          <button className="px-4 py-2 bg-text-primary text-bg-base rounded-lg font-medium hover:bg-text-primary/90 transition-colors">
            Export
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-status-error">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Failed to load audit log data</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Please check your authentication or try again later.
          </p>
        </div>
      )}

      {/* Audit Log Table */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <DataTable
          columns={[
            { key: 'timestamp', label: 'Timestamp', width: '160px' },
            { key: 'who', label: 'Administrator', width: '200px' },
            { key: 'action', label: 'Action', width: '140px' },
            { key: 'target', label: 'Target', width: '150px' },
            { key: 'change', label: 'Change', width: '200px' },
            { key: 'reason', label: 'Reason' },
          ]}
          data={auditLog.map(entry => ({
            ...entry,
            timestamp: <span className="font-mono text-xs">{entry.timestamp}</span>,
            who: <code className="font-mono text-xs">{entry.who}</code>,
            action: (
              <code className="text-xs bg-status-info-bg text-status-info px-2 py-1 rounded font-mono">
                {entry.action}
              </code>
            ),
            target: <code className="font-mono text-xs">{entry.target}</code>,
            change: entry.before && entry.after ? (
              <div className="text-xs">
                <span className="text-text-muted">{entry.before}</span>
                <span className="text-text-secondary mx-1">→</span>
                <span className="text-text-primary">{entry.after}</span>
              </div>
            ) : (
              <span className="text-text-muted text-xs">—</span>
            ),
          }))}
          isLoading={isLoading}
        />
      </div>

      {/* Details Section */}
      <div className="bg-status-info-bg border border-status-info/20 rounded-lg p-6">
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 bg-status-info rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
            ℹ
          </div>
          <div>
            <h3 className="font-medium text-status-info mb-2">Audit Log Policy</h3>
            <p className="text-sm text-text-secondary">
              All administrative actions are permanently logged with actor identification, timestamps, before/after states, 
              and required reason codes. Audit logs are tamper-proof and retained for 7 years for compliance purposes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
