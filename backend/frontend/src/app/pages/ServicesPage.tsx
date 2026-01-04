import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchServicesData } from '../data/mock-data';
import { StatusBadge } from '../components/StatusBadge';
import { DataTable } from '../components/DataTable';
import { Drawer } from '../components/Drawer';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export function ServicesPage() {
  const [selectedService, setSelectedService] = useState<any>(null);

  const { data: services = [], isLoading, error, refetch } = useQuery({
    queryKey: ['services'],
    queryFn: fetchServicesData,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Services</h1>
          <p className="text-text-secondary">Infrastructure service health and monitoring</p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-3 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {error && (
        <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-status-error">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Failed to load services data</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Please check your authentication or try again later.
          </p>
        </div>
      )}

      {/* Services Table */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <DataTable
          columns={[
            { key: 'name', label: 'Service', width: '200px' },
            { key: 'statusBadge', label: 'Status', width: '120px' },
            { key: 'uptime', label: 'Uptime (30d)', width: '140px' },
            { key: 'version', label: 'Version', width: '120px' },
            { key: 'requests', label: 'Requests (1h)', width: '140px', align: 'right' },
            { key: 'errors', label: 'Errors (1h)', width: '120px', align: 'right' },
          ]}
          data={services.map(service => ({
            ...service,
            statusBadge: <StatusBadge status={service.status as any}>{service.status}</StatusBadge>,
            version: <code className="font-mono text-xs">{service.version}</code>,
          }))}
          onRowClick={setSelectedService}
          isLoading={isLoading}
        />
      </div>

      {/* Service Detail Drawer */}
      <Drawer
        isOpen={selectedService !== null}
        onClose={() => setSelectedService(null)}
        title={selectedService?.name || 'Service Detail'}
        width="lg"
      >
        {selectedService && (
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <StatusBadge status={selectedService.status} size="md">{selectedService.status}</StatusBadge>
              <div className="text-sm text-text-muted">Version {selectedService.version}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Uptime</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedService.uptime}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Requests (1h)</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedService.requests?.toLocaleString() || '0'}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Errors (1h)</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedService.errors || '0'}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Error Rate</div>
                <div className="text-2xl font-semibold text-text-primary">
                  {selectedService.requests > 0 ? ((selectedService.errors / selectedService.requests) * 100).toFixed(2) : '0.00'}%
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-text-primary mb-3">Dependencies</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-bg-elevated border border-border-default rounded-lg">
                  <span className="text-sm text-text-primary">PostgreSQL</span>
                  <StatusBadge status="healthy">healthy</StatusBadge>
                </div>
                <div className="flex items-center justify-between p-3 bg-bg-elevated border border-border-default rounded-lg">
                  <span className="text-sm text-text-primary">Redis Cache</span>
                  <StatusBadge status="healthy">healthy</StatusBadge>
                </div>
                <div className="flex items-center justify-between p-3 bg-bg-elevated border border-border-default rounded-lg">
                  <span className="text-sm text-text-primary">Indexer Service</span>
                  <StatusBadge status="degraded">degraded</StatusBadge>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-border-default">
              <button className="flex-1 px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
                View Logs
              </button>
              <button className="flex-1 px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
                View Errors
              </button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
