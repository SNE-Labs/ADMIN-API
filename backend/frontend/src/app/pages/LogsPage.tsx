import { useQuery } from '@tanstack/react-query';
import { StatusBadge } from '../components/StatusBadge';
import { DataTable } from '../components/DataTable';
import { fetchLogsData } from '../data/mock-data';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export function LogsPage() {
  const { data: logs = [], isLoading, error, refetch } = useQuery({
    queryKey: ['logs'],
    queryFn: fetchLogsData,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Logs & Events</h1>
          <p className="text-text-secondary">Real-time log streaming and event monitoring</p>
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

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="px-3 py-1.5 bg-status-info-bg border border-status-info/20 rounded-md text-sm text-status-info flex items-center gap-2">
          Severity: Error
          <button className="hover:text-status-info/80">×</button>
        </div>
        <div className="px-3 py-1.5 bg-status-info-bg border border-status-info/20 rounded-md text-sm text-status-info flex items-center gap-2">
          Service: Labs API
          <button className="hover:text-status-info/80">×</button>
        </div>
      </div>

      {error && (
        <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-status-error">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Failed to load logs data</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Please check your authentication or try again later.
          </p>
        </div>
      )}

      {/* Logs Table */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <DataTable
          columns={[
            { key: 'timestamp', label: 'Timestamp', width: '160px' },
            { key: 'service', label: 'Service', width: '140px' },
            { key: 'severityBadge', label: 'Severity', width: '100px' },
            { key: 'route', label: 'Route', width: '240px' },
            { key: 'wallet', label: 'Wallet', width: '150px' },
            { key: 'message', label: 'Message' },
          ]}
          data={logs.map(log => ({
            ...log,
            timestamp: <span className="font-mono text-xs">{log.timestamp}</span>,
            wallet: <code className="font-mono text-xs">{log.wallet}</code>,
            severityBadge: (
              <StatusBadge
                status={log.severity === 'error' ? 'error' : log.severity === 'warn' ? 'warning' : 'info'}
              >
                {log.severity}
              </StatusBadge>
            ),
          }))}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
