import { Search, Bell, CheckCircle2, AlertTriangle, Info, X, Plus, Minus, Check } from 'lucide-react';
import { StatusBadge, TierBadge } from '../components/StatusBadge';

export function ComponentsPage() {
  return (
    <div className="p-8 space-y-12 max-w-7xl">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Component Library</h1>
        <p className="text-text-secondary">Atomic components → Composite patterns → Data-dense tables</p>
      </div>

      {/* Buttons */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Buttons</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="flex flex-wrap gap-4">
            <button className="px-4 py-2 bg-text-primary text-bg-base rounded-lg font-medium hover:bg-text-primary/90 transition-colors">
              Primary
            </button>
            <button className="px-4 py-2 bg-bg-overlay border border-border-default text-text-primary rounded-lg font-medium hover:bg-bg-base transition-colors">
              Secondary
            </button>
            <button className="px-4 py-2 text-text-primary rounded-lg font-medium hover:bg-bg-overlay transition-colors">
              Ghost
            </button>
            <button className="px-4 py-2 bg-status-error text-text-primary rounded-lg font-medium hover:bg-status-error/90 transition-colors">
              Danger
            </button>
            <button className="px-4 py-2 bg-bg-overlay border border-border-default text-text-primary rounded-lg font-medium opacity-50 cursor-not-allowed">
              Disabled
            </button>
          </div>
        </div>
      </section>

      {/* Inputs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Inputs & Search</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Standard Input</label>
              <input
                type="text"
                placeholder="Enter value..."
                className="w-full px-3 py-2 bg-bg-overlay border border-border-default rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-border-emphasis"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Search Input</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-3 py-2 bg-bg-overlay border border-border-default rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-border-emphasis"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Badges</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-text-secondary mb-3">Status Badges</h3>
              <div className="flex flex-wrap gap-3">
                <StatusBadge status="success">Success</StatusBadge>
                <StatusBadge status="warning">Warning</StatusBadge>
                <StatusBadge status="error">Error</StatusBadge>
                <StatusBadge status="info">Info</StatusBadge>
                <StatusBadge status="healthy">Healthy</StatusBadge>
                <StatusBadge status="degraded">Degraded</StatusBadge>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-text-secondary mb-3">Tier Badges</h3>
              <div className="flex flex-wrap gap-3">
                <TierBadge tier="Free" />
                <TierBadge tier="Pro" />
                <TierBadge tier="Enterprise" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alerts & Toasts */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Alerts & Notifications</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6 space-y-4">
          <div className="flex items-start gap-3 p-4 bg-status-success-bg border border-status-success/20 rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-status-success flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-status-success">Operation successful</h4>
              <p className="text-sm text-text-secondary mt-1">User tier updated successfully</p>
            </div>
            <button className="text-status-success hover:text-status-success/80">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-start gap-3 p-4 bg-status-warning-bg border border-status-warning/20 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-status-warning flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-status-warning">Warning</h4>
              <p className="text-sm text-text-secondary mt-1">Error rate above threshold</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-status-error-bg border border-status-error/20 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-status-error flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-status-error">Critical error</h4>
              <p className="text-sm text-text-secondary mt-1">Indexer connection failed</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-status-info-bg border border-status-info/20 rounded-lg">
            <Info className="w-5 h-5 text-status-info flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-status-info">Information</h4>
              <p className="text-sm text-text-secondary mt-1">System maintenance scheduled</p>
            </div>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Form Controls</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="grid grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-text-secondary">Checkboxes</h3>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border-default bg-bg-overlay" defaultChecked />
                <span className="text-sm text-text-primary">Option 1</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border-default bg-bg-overlay" />
                <span className="text-sm text-text-primary">Option 2</span>
              </label>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium text-text-secondary">Radio Buttons</h3>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="demo" className="w-4 h-4 border-border-default bg-bg-overlay" defaultChecked />
                <span className="text-sm text-text-primary">Choice A</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="demo" className="w-4 h-4 border-border-default bg-bg-overlay" />
                <span className="text-sm text-text-primary">Choice B</span>
              </label>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium text-text-secondary">Switch</h3>
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative w-11 h-6 bg-bg-overlay border border-border-default rounded-full">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-text-primary rounded-full transition-transform"></div>
                </div>
                <span className="text-sm text-text-primary">Enabled</span>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Tabs & Segmented Control</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="flex gap-1 bg-bg-overlay border border-border-default rounded-lg p-1 w-fit">
            <button className="px-4 py-2 bg-bg-elevated text-text-primary rounded-md font-medium transition-colors">
              Overview
            </button>
            <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
              Timeline
            </button>
            <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
              Related
            </button>
          </div>
        </div>
      </section>

      {/* Data Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Data-Dense Table</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-bg-overlay border-b border-border-default">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Timestamp</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Endpoint</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Latency</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Wallet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              <tr className="hover:bg-bg-elevated cursor-pointer">
                <td className="px-4 py-3 text-sm text-text-muted font-mono">15:23:41</td>
                <td className="px-4 py-3 text-sm text-text-primary">/api/v2/radar/query</td>
                <td className="px-4 py-3"><StatusBadge status="success">200</StatusBadge></td>
                <td className="px-4 py-3 text-sm text-text-primary">38ms</td>
                <td className="px-4 py-3 text-sm text-text-primary font-mono">0x742d...a8c3</td>
              </tr>
              <tr className="hover:bg-bg-elevated cursor-pointer">
                <td className="px-4 py-3 text-sm text-text-muted font-mono">15:23:39</td>
                <td className="px-4 py-3 text-sm text-text-primary">/api/v1/labs/metadata</td>
                <td className="px-4 py-3"><StatusBadge status="success">200</StatusBadge></td>
                <td className="px-4 py-3 text-sm text-text-primary">52ms</td>
                <td className="px-4 py-3 text-sm text-text-primary font-mono">0x1a2b...5f6e</td>
              </tr>
              <tr className="hover:bg-bg-elevated cursor-pointer">
                <td className="px-4 py-3 text-sm text-text-muted font-mono">15:23:37</td>
                <td className="px-4 py-3 text-sm text-text-primary">/api/auth/verify</td>
                <td className="px-4 py-3"><StatusBadge status="error">401</StatusBadge></td>
                <td className="px-4 py-3 text-sm text-text-primary">12ms</td>
                <td className="px-4 py-3 text-sm text-text-primary font-mono">0x9c8d...2b1a</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Skeleton Loading */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Skeleton States</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6 space-y-4">
          <div className="h-4 bg-bg-overlay rounded animate-pulse w-3/4"></div>
          <div className="h-4 bg-bg-overlay rounded animate-pulse w-1/2"></div>
          <div className="h-4 bg-bg-overlay rounded animate-pulse w-5/6"></div>
        </div>
      </section>
    </div>
  );
}
