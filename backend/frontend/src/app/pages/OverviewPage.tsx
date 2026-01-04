import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { TrendingUp, TrendingDown, Activity, AlertTriangle, Clock, Server, RefreshCw } from 'lucide-react';
import { KPICard } from '../components/KPICard';
import { StatusBadge } from '../components/StatusBadge';
import { DataTable } from '../components/DataTable';
import { Drawer } from '../components/Drawer';
import {
  fetchKPIData,
  fetchServicesData,
  fetchErrorsData,
  fetchIncidentsData,
  fetchTimeSeriesData
} from '../data/mock-data';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function OverviewPage() {
  const [selectedService, setSelectedService] = useState<any>(null);

  // Fetch data using React Query
  const { data: kpis = { requestsPerMin: 0, errorRate: 0, p50Latency: 0, p95Latency: 0, cacheHit: 0 }, isLoading: kpisLoading } = useQuery({
    queryKey: ['kpis'],
    queryFn: fetchKPIData,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const { data: services = [], isLoading: servicesLoading } = useQuery({
    queryKey: ['services'],
    queryFn: fetchServicesData,
    refetchInterval: 30000,
  });

  const { data: errors = [], isLoading: errorsLoading } = useQuery({
    queryKey: ['errors'],
    queryFn: fetchErrorsData,
    refetchInterval: 60000, // Refetch every minute
  });

  const { data: incidents = [], isLoading: incidentsLoading } = useQuery({
    queryKey: ['incidents'],
    queryFn: fetchIncidentsData,
    refetchInterval: 60000,
  });

  const { data: timeSeries = [], isLoading: timeSeriesLoading } = useQuery({
    queryKey: ['timeseries'],
    queryFn: fetchTimeSeriesData,
    refetchInterval: 30000,
  });

  const isLoading = kpisLoading || servicesLoading || errorsLoading || incidentsLoading || timeSeriesLoading;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Overview</h1>
          <p className="text-text-secondary">Real-time system health and performance metrics</p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 px-3 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          label="Requests / min"
          value={kpis.requestsPerMin.toLocaleString()}
          trend={4.2}
          trendLabel="vs last hour"
          status="success"
          icon={<Activity className="w-5 h-5" />}
          isLoading={kpisLoading}
        />
        <KPICard
          label="Error Rate"
          value={kpis.errorRate}
          unit="%"
          trend={-12}
          trendLabel="vs last hour"
          status="success"
          icon={<AlertTriangle className="w-5 h-5" />}
          isLoading={kpisLoading}
        />
        <KPICard
          label="p50 Latency"
          value={kpis.p50Latency}
          unit="ms"
          trend={-3}
          trendLabel="vs last hour"
          status="success"
          icon={<Clock className="w-5 h-5" />}
          isLoading={kpisLoading}
        />
        <KPICard
          label="p95 Latency"
          value={kpis.p95Latency}
          unit="ms"
          trend={8}
          trendLabel="vs last hour"
          status="warning"
          icon={<Clock className="w-5 h-5" />}
          isLoading={kpisLoading}
        />
        <KPICard
          label="Cache Hit Rate"
          value={kpis.cacheHit}
          unit="%"
          trend={2.1}
          trendLabel="vs last hour"
          status="success"
          icon={<Server className="w-5 h-5" />}
          isLoading={kpisLoading}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <h3 className="font-semibold text-text-primary mb-4">Request Volume</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={timeSeries}>
              <defs>
                <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="time" stroke="#9a9aaa" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9a9aaa" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a24',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#e8e8ed'
                }}
              />
              <Area type="monotone" dataKey="requests" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRequests)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <h3 className="font-semibold text-text-primary mb-4">Latency Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={timeSeries}>
              <defs>
                <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="time" stroke="#9a9aaa" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9a9aaa" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a24',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#e8e8ed'
                }}
              />
              <Area type="monotone" dataKey="latency" stroke="#22c55e" fillOpacity={1} fill="url(#colorLatency)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Service Health */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <div className="px-6 py-4 border-b border-border-default">
          <h2 className="text-xl font-semibold text-text-primary">Service Health</h2>
        </div>
        <DataTable
          columns={[
            { key: 'name', label: 'Service' },
            { key: 'statusBadge', label: 'Status' },
            { key: 'uptime', label: 'Uptime' },
            { key: 'version', label: 'Version' },
            { key: 'requests', label: 'Requests (1h)', align: 'right' },
            { key: 'errors', label: 'Errors (1h)', align: 'right' },
          ]}
          data={services.map(service => ({
            ...service,
            statusBadge: <StatusBadge status={service.status as any}>{service.status}</StatusBadge>
          }))}
          onRowClick={setSelectedService}
        />
      </div>

      {/* Recent Incidents & Top Errors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-bg-elevated border border-border-default rounded-lg">
          <div className="px-6 py-4 border-b border-border-default">
            <h2 className="text-lg font-semibold text-text-primary">Recent Incidents</h2>
          </div>
          <div className="divide-y divide-border-subtle">
            {incidents.slice(0, 3).map(incident => (
              <div key={incident.id} className="p-4 hover:bg-bg-overlay cursor-pointer transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-text-primary">{incident.title}</h4>
                  <StatusBadge status={incident.status as any}>{incident.status}</StatusBadge>
                </div>
                <div className="flex items-center gap-4 text-sm text-text-muted">
                  <span>{incident.created}</span>
                  <span>•</span>
                  <span>{incident.impact_requests} requests affected</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-bg-elevated border border-border-default rounded-lg">
          <div className="px-6 py-4 border-b border-border-default">
            <h2 className="text-lg font-semibold text-text-primary">Top Error Fingerprints</h2>
          </div>
          <div className="divide-y divide-border-subtle">
            {errors.map(error => (
              <div key={error.id} className="p-4 hover:bg-bg-overlay cursor-pointer transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <code className="text-sm text-status-error bg-status-error-bg px-2 py-1 rounded font-mono">
                    {error.fingerprint}
                  </code>
                  <span className="text-sm font-medium text-text-primary">{error.count} occurrences</span>
                </div>
                <div className="text-sm text-text-muted">
                  Last seen: {error.last_seen}
                </div>
              </div>
            ))}
          </div>
        </div>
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
                <div className="text-2xl font-semibold text-text-primary">{selectedService.requests.toLocaleString()}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Errors (1h)</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedService.errors}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Error Rate</div>
                <div className="text-2xl font-semibold text-text-primary">
                  {((selectedService.errors / selectedService.requests) * 100).toFixed(2)}%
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
