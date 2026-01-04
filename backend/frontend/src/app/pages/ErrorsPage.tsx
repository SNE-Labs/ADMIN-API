import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { DataTable } from '../components/DataTable';
import { Drawer } from '../components/Drawer';
import { fetchErrorsData } from '../data/mock-data';

export function ErrorsPage() {
  const [selectedError, setSelectedError] = useState<any>(null);

  const { data: errors = [], isLoading, error, refetch } = useQuery({
    queryKey: ['errors'],
    queryFn: fetchErrorsData,
    refetchInterval: 60000, // Refetch every minute
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Errors</h1>
          <p className="text-text-secondary">Error tracking and triage by fingerprint</p>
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
            Group by Service
          </button>
          <button className="px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
            Filters
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-status-error">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Failed to load errors data</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Please check your authentication or try again later.
          </p>
        </div>
      )}

      {/* Error Fingerprints Table */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <DataTable
          columns={[
            { key: 'fingerprintCode', label: 'Fingerprint', width: '300px' },
            { key: 'count', label: 'Count', width: '100px', align: 'right' },
            { key: 'first_seen', label: 'First Seen', width: '180px' },
            { key: 'last_seen', label: 'Last Seen', width: '180px' },
            { key: 'affected_count', label: 'Affected Endpoints', width: '150px', align: 'right' },
          ]}
          data={errors.map(error => ({
            ...error,
            fingerprintCode: (
              <code className="text-sm text-status-error bg-status-error-bg px-2 py-1 rounded font-mono">
                {error.fingerprint}
              </code>
            ),
            affected_count: error.affected_endpoints.length,
          }))}
          onRowClick={setSelectedError}
          isLoading={isLoading}
        />
      </div>

      {/* Error Detail Drawer */}
      <Drawer
        isOpen={selectedError !== null}
        onClose={() => setSelectedError(null)}
        title="Error Detail"
        width="xl"
      >
        {selectedError && (
          <div className="p-6 space-y-6">
            {/* Tabs */}
            <div className="flex gap-1 bg-bg-overlay border border-border-default rounded-lg p-1">
              <button className="px-4 py-2 bg-bg-elevated text-text-primary rounded-md font-medium transition-colors">
                Overview
              </button>
              <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
                Stack Trace
              </button>
              <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
                Occurrences
              </button>
              <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
                Timeline
              </button>
            </div>

            {/* Fingerprint */}
            <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-status-error flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm text-text-secondary mb-1">Error Fingerprint</div>
                  <code className="text-status-error font-mono">{selectedError.fingerprint}</code>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Total Occurrences</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedError.count}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Affected Endpoints</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedError.affected_endpoints.length}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Affected Users</div>
                <div className="text-2xl font-semibold text-text-primary">24</div>
              </div>
            </div>

            {/* Timeline */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">First Seen</div>
                <div className="text-text-primary">{selectedError.first_seen}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Last Seen</div>
                <div className="text-text-primary">{selectedError.last_seen}</div>
              </div>
            </div>

            {/* Affected Endpoints */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Affected Endpoints</h3>
              <div className="space-y-2">
                {selectedError.affected_endpoints.map((endpoint: string, i: number) => (
                  <div key={i} className="p-3 bg-bg-elevated border border-border-default rounded-lg">
                    <code className="text-sm text-text-primary font-mono">{endpoint}</code>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack Trace Preview */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Stack Trace (Preview)</h3>
              <div className="bg-bg-overlay border border-border-default rounded-lg p-4 overflow-x-auto">
                <pre className="text-xs text-text-secondary font-mono leading-relaxed">
{`IndexError: list index out of range
  at RadarQueryHandler.execute (handler.ts:342)
  at processQuery (processor.ts:128)
  at handleRequest (router.ts:56)
  at middleware.ts:23`}
                </pre>
              </div>
            </div>

            {/* Correlation */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Related Data</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center justify-between p-3 bg-bg-elevated hover:bg-bg-overlay border border-border-default rounded-lg transition-colors">
                  <span className="text-sm text-text-primary">View filtered requests ({selectedError.count})</span>
                  <span className="text-xs text-text-muted">→</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-bg-elevated hover:bg-bg-overlay border border-border-default rounded-lg transition-colors">
                  <span className="text-sm text-text-primary">View correlated logs</span>
                  <span className="text-xs text-text-muted">→</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-border-default">
              <button className="flex-1 px-4 py-2 bg-status-error text-text-primary rounded-lg font-medium hover:bg-status-error/90 transition-colors">
                Create Incident
              </button>
              <button className="flex-1 px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
                Mark as Resolved
              </button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
