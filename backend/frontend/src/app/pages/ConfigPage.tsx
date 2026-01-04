import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { fetchConfigData } from '../data/mock-data';
import { StatusBadge } from '../components/StatusBadge';

export function ConfigPage() {
  const { data: config = { rateLimits: [], cacheTTL: [], featureFlags: [] }, isLoading, error, refetch } = useQuery({
    queryKey: ['config'],
    queryFn: fetchConfigData,
    refetchInterval: 300000, // Refetch every 5 minutes (config doesn't change often)
  });
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Configuration</h1>
          <p className="text-text-secondary">System configuration and feature flags (Read-only)</p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-3 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Security Banner */}
      <div className="bg-status-warning-bg border border-status-warning/20 rounded-lg p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-status-warning flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-medium text-status-warning mb-2">Configuration Changes are Deploy-Controlled</h3>
            <p className="text-sm text-text-secondary">
              All configuration changes must go through the deployment pipeline. This console provides read-only 
              visibility for operational awareness. To modify configuration, submit a PR to the infrastructure repository.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-status-error">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Failed to load configuration data</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Please check your authentication or try again later.
          </p>
        </div>
      )}

      {/* Rate Limits */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <div className="px-6 py-4 border-b border-border-default">
          <h2 className="text-xl font-semibold text-text-primary">Rate Limit Rules</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg-overlay border-b border-border-default">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase">Tier</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase">Requests / Minute</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase">Requests / Day</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {config.rateLimits.map((rule, i) => (
                <tr key={i}>
                  <td className="px-6 py-4 text-text-primary">{rule.tier}</td>
                  <td className="px-6 py-4 text-text-primary font-mono">{rule.requests_per_minute.toLocaleString()}</td>
                  <td className="px-6 py-4 text-text-primary font-mono">
                    {typeof rule.requests_per_day === 'string' ? rule.requests_per_day : rule.requests_per_day.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cache TTL Policies */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <div className="px-6 py-4 border-b border-border-default">
          <h2 className="text-xl font-semibold text-text-primary">Cache TTL Policies</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg-overlay border-b border-border-default">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase">Endpoint</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase">TTL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {config.cacheTTL.map((rule, i) => (
                <tr key={i}>
                  <td className="px-6 py-4 text-text-primary font-mono text-sm">{rule.endpoint}</td>
                  <td className="px-6 py-4 text-text-primary font-mono">{rule.ttl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Flags */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <div className="px-6 py-4 border-b border-border-default">
          <h2 className="text-xl font-semibold text-text-primary">Feature Flags</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg-overlay border-b border-border-default">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase">Feature</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase">Rollout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {config.featureFlags.map((flag, i) => (
                <tr key={i}>
                  <td className="px-6 py-4 text-text-primary font-mono text-sm">{flag.name}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={flag.enabled ? 'success' : 'error'}>
                      {flag.enabled ? 'Enabled' : 'Disabled'}
                    </StatusBadge>
                  </td>
                  <td className="px-6 py-4 text-text-primary">{flag.rollout}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
