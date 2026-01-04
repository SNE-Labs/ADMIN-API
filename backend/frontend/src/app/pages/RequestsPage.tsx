import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Copy, ExternalLink, AlertTriangle, RefreshCw } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { DataTable } from '../components/DataTable';
import { Drawer } from '../components/Drawer';
import { fetchRequestsData } from '../data/mock-data';

export function RequestsPage() {
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  const { data: requests = [], isLoading, error, refetch } = useQuery({
    queryKey: ['requests'],
    queryFn: fetchRequestsData,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Requests</h1>
          <p className="text-text-secondary">Real-time API request monitoring and analytics</p>
        </div>
        <div className="flex items-center gap-3">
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
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="px-3 py-1.5 bg-status-info-bg border border-status-info/20 rounded-md text-sm text-status-info flex items-center gap-2">
          Status: 200
          <button className="hover:text-status-info/80">×</button>
        </div>
        <div className="px-3 py-1.5 bg-status-info-bg border border-status-info/20 rounded-md text-sm text-status-info flex items-center gap-2">
          Product: Radar
          <button className="hover:text-status-info/80">×</button>
        </div>
        <button className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary transition-colors">
          + Add filter
        </button>
      </div>

      {error && (
        <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-status-error">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Failed to load requests data</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Please check your authentication or try again later.
          </p>
        </div>
      )}

      {/* Requests Table */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <DataTable
          columns={[
            { key: 'timestamp', label: 'Timestamp', width: '140px' },
            { key: 'endpoint', label: 'Endpoint', width: '300px' },
            { key: 'statusBadge', label: 'Status', width: '100px' },
            { key: 'latency', label: 'Latency', width: '100px' },
            { key: 'wallet', label: 'Wallet', width: '150px' },
            { key: 'product', label: 'Product', width: '100px' },
          ]}
          data={requests.map(req => ({
            ...req,
            statusBadge: (
              <StatusBadge status={req.status >= 200 && req.status < 300 ? 'success' : 'error'}>
                {req.status}
              </StatusBadge>
            ),
            latency: `${req.latency}ms`,
          }))}
          onRowClick={setSelectedRequest}
          isLoading={isLoading}
        />
      </div>

      {/* Request Detail Drawer */}
      <Drawer
        isOpen={selectedRequest !== null}
        onClose={() => setSelectedRequest(null)}
        title="Request Detail"
        width="lg"
      >
        {selectedRequest && (
          <div className="p-6 space-y-6">
            {/* Tabs */}
            <div className="flex gap-1 bg-bg-overlay border border-border-default rounded-lg p-1">
              <button className="px-4 py-2 bg-bg-elevated text-text-primary rounded-md font-medium transition-colors">
                Overview
              </button>
              <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
                Headers
              </button>
              <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
                Payload
              </button>
              <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
                Response
              </button>
            </div>

            {/* Request ID */}
            <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
              <div className="text-sm text-text-secondary mb-2">Request ID</div>
              <div className="flex items-center gap-2">
                <code className="text-text-primary font-mono">{selectedRequest.request_id}</code>
                <button className="p-1 hover:bg-bg-overlay rounded transition-colors">
                  <Copy className="w-4 h-4 text-text-muted" />
                </button>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Timestamp</div>
                <div className="text-text-primary">{selectedRequest.timestamp}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Status</div>
                <StatusBadge status={selectedRequest.status >= 200 && selectedRequest.status < 300 ? 'success' : 'error'}>
                  {selectedRequest.status}
                </StatusBadge>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Latency</div>
                <div className="text-text-primary">{selectedRequest.latency}ms</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Product</div>
                <div className="text-text-primary">{selectedRequest.product}</div>
              </div>
            </div>

            {/* Endpoint */}
            <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
              <div className="text-sm text-text-secondary mb-2">Endpoint</div>
              <code className="text-text-primary font-mono text-sm">{selectedRequest.endpoint}</code>
            </div>

            {/* Wallet */}
            <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
              <div className="text-sm text-text-secondary mb-2">Wallet Address</div>
              <div className="flex items-center justify-between">
                <code className="text-text-primary font-mono">{selectedRequest.wallet}</code>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-text-primary hover:text-text-primary bg-bg-overlay hover:bg-bg-base border border-border-default rounded-md transition-colors">
                  View User
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Correlation */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Correlation</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center justify-between p-3 bg-bg-elevated hover:bg-bg-overlay border border-border-default rounded-lg transition-colors">
                  <span className="text-sm text-text-primary">View related logs (8)</span>
                  <ExternalLink className="w-4 h-4 text-text-muted" />
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-bg-elevated hover:bg-bg-overlay border border-border-default rounded-lg transition-colors">
                  <span className="text-sm text-text-primary">View user timeline</span>
                  <ExternalLink className="w-4 h-4 text-text-muted" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-border-default">
              <button className="flex-1 px-4 py-2 bg-text-primary text-bg-base rounded-lg font-medium hover:bg-text-primary/90 transition-colors">
                Export Request
              </button>
              <button className="flex-1 px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
                Copy cURL
              </button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
