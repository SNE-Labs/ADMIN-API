export function MobilePage() {
  return (
    <div className="p-8 space-y-12 max-w-7xl">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Mobile Screens (390px)</h1>
        <p className="text-text-secondary">Essential mobile-optimized views for on-the-go monitoring</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Mobile Screen 1 - Overview */}
        <div className="bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
          <div className="bg-bg-overlay border-b border-border-default p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-1 bg-text-muted rounded-full"></div>
              <div className="text-xs text-text-muted">09:41</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xs text-text-muted">5G</div>
              <div className="w-4 h-3 border border-text-muted rounded-sm"></div>
            </div>
          </div>
          
          <div className="p-4 space-y-4" style={{ width: '360px' }}>
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-text-primary">Overview</h2>
              <button className="text-xs text-text-secondary">≡</button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                <div className="text-xs text-text-secondary">Requests/min</div>
                <div className="text-lg font-semibold text-text-primary">1,247</div>
                <div className="text-xs text-status-success">↑ 4.2%</div>
              </div>
              <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                <div className="text-xs text-text-secondary">Error Rate</div>
                <div className="text-lg font-semibold text-text-primary">0.34%</div>
                <div className="text-xs text-status-success">↓ 12%</div>
              </div>
              <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                <div className="text-xs text-text-secondary">p50 Latency</div>
                <div className="text-lg font-semibold text-text-primary">42ms</div>
              </div>
              <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                <div className="text-xs text-text-secondary">Cache Hit</div>
                <div className="text-lg font-semibold text-text-primary">87.3%</div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-text-primary">Services</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-bg-overlay border border-border-default rounded-lg">
                  <div>
                    <div className="text-sm text-text-primary">Radar API</div>
                    <div className="text-xs text-text-muted">v2.4.1</div>
                  </div>
                  <div className="px-2 py-1 bg-status-success-bg text-status-success rounded text-xs">Healthy</div>
                </div>
                <div className="flex items-center justify-between p-3 bg-bg-overlay border border-border-default rounded-lg">
                  <div>
                    <div className="text-sm text-text-primary">Labs API</div>
                    <div className="text-xs text-text-muted">v1.8.2</div>
                  </div>
                  <div className="px-2 py-1 bg-status-success-bg text-status-success rounded text-xs">Healthy</div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-text-primary">Recent Incidents</h3>
              <div className="p-3 bg-status-error-bg border border-status-error/20 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-xs text-status-error">Indexer Timeouts</div>
                  <div className="px-1.5 py-0.5 bg-status-error text-text-primary rounded text-xs">Open</div>
                </div>
                <div className="text-xs text-text-muted">3h 23m · 342 requests</div>
              </div>
            </div>
          </div>

          <div className="bg-bg-elevated border-t border-border-default px-4 py-3 flex justify-around">
            <button className="text-status-info text-xs">Overview</button>
            <button className="text-text-muted text-xs">Services</button>
            <button className="text-text-muted text-xs">Errors</button>
            <button className="text-text-muted text-xs">Users</button>
          </div>
        </div>

        {/* Mobile Screen 2 - Requests List */}
        <div className="bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
          <div className="bg-bg-overlay border-b border-border-default p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-1 bg-text-muted rounded-full"></div>
              <div className="text-xs text-text-muted">09:41</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xs text-text-muted">5G</div>
              <div className="w-4 h-3 border border-text-muted rounded-sm"></div>
            </div>
          </div>
          
          <div className="p-4 space-y-4" style={{ width: '360px' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button className="text-text-secondary">←</button>
                <h2 className="font-semibold text-text-primary">Requests</h2>
              </div>
              <button className="text-xs text-text-secondary">Filters</button>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Search requests..."
                className="w-full pl-3 pr-3 py-2 bg-bg-overlay border border-border-default rounded-lg text-sm text-text-primary placeholder:text-text-muted"
              />
            </div>

            <div className="space-y-2">
              <div className="p-3 bg-bg-overlay border border-border-default rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <code className="text-xs font-mono text-text-primary">req_8x7k2m</code>
                  <div className="px-2 py-0.5 bg-status-success-bg text-status-success rounded text-xs">200</div>
                </div>
                <div className="text-xs text-text-muted">/api/v2/radar/query</div>
                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <span>38ms</span>
                  <span>•</span>
                  <span>15:23:41</span>
                  <span>•</span>
                  <span>0x742d...a8c3</span>
                </div>
              </div>

              <div className="p-3 bg-bg-overlay border border-border-default rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <code className="text-xs font-mono text-text-primary">req_9j4n1p</code>
                  <div className="px-2 py-0.5 bg-status-success-bg text-status-success rounded text-xs">200</div>
                </div>
                <div className="text-xs text-text-muted">/api/v1/labs/metadata</div>
                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <span>52ms</span>
                  <span>•</span>
                  <span>15:23:39</span>
                  <span>•</span>
                  <span>0x1a2b...5f6e</span>
                </div>
              </div>

              <div className="p-3 bg-bg-overlay border border-status-error/20 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <code className="text-xs font-mono text-text-primary">req_5k8m3q</code>
                  <div className="px-2 py-0.5 bg-status-error-bg text-status-error rounded text-xs">401</div>
                </div>
                <div className="text-xs text-text-muted">/api/auth/verify</div>
                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <span>12ms</span>
                  <span>•</span>
                  <span>15:23:37</span>
                  <span>•</span>
                  <span>0x9c8d...2b1a</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-bg-elevated border-t border-border-default px-4 py-3 flex justify-around">
            <button className="text-text-muted text-xs">Overview</button>
            <button className="text-text-muted text-xs">Services</button>
            <button className="text-text-muted text-xs">Errors</button>
            <button className="text-status-info text-xs">Requests</button>
          </div>
        </div>

        {/* Mobile Screen 3 - Request Detail (Full-screen drawer) */}
        <div className="bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
          <div className="bg-bg-overlay border-b border-border-default p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-1 bg-text-muted rounded-full"></div>
              <div className="text-xs text-text-muted">09:41</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xs text-text-muted">5G</div>
              <div className="w-4 h-3 border border-text-muted rounded-sm"></div>
            </div>
          </div>
          
          <div className="p-4 space-y-4" style={{ width: '360px' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button className="text-text-secondary">←</button>
                <h2 className="font-semibold text-text-primary">Request Detail</h2>
              </div>
              <button className="text-xs text-text-secondary">···</button>
            </div>

            <div className="flex gap-1 bg-bg-overlay border border-border-default rounded-lg p-1">
              <button className="flex-1 px-3 py-1.5 bg-bg-elevated text-text-primary rounded text-xs">Overview</button>
              <button className="flex-1 px-3 py-1.5 text-text-secondary text-xs">Headers</button>
              <button className="flex-1 px-3 py-1.5 text-text-secondary text-xs">Response</button>
            </div>

            <div className="space-y-3">
              <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                <div className="text-xs text-text-secondary mb-1">Request ID</div>
                <code className="text-xs text-text-primary font-mono">req_8x7k2m</code>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                  <div className="text-xs text-text-secondary mb-1">Status</div>
                  <div className="px-2 py-0.5 bg-status-success-bg text-status-success rounded text-xs inline-block">200</div>
                </div>
                <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                  <div className="text-xs text-text-secondary mb-1">Latency</div>
                  <div className="text-sm text-text-primary">38ms</div>
                </div>
              </div>

              <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                <div className="text-xs text-text-secondary mb-1">Endpoint</div>
                <code className="text-xs text-text-primary font-mono break-all">/api/v2/radar/query</code>
              </div>

              <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                <div className="text-xs text-text-secondary mb-1">Wallet</div>
                <code className="text-xs text-text-primary font-mono">0x742d...a8c3</code>
              </div>

              <div className="bg-bg-overlay border border-border-default rounded-lg p-3">
                <div className="text-xs text-text-secondary mb-1">Timestamp</div>
                <div className="text-xs text-text-primary">2026-01-04 15:23:41</div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-text-primary">Correlation</h3>
              <button className="w-full p-3 bg-bg-overlay hover:bg-bg-base border border-border-default rounded-lg text-xs text-text-primary text-left">
                View related logs (8) →
              </button>
              <button className="w-full p-3 bg-bg-overlay hover:bg-bg-base border border-border-default rounded-lg text-xs text-text-primary text-left">
                View user timeline →
              </button>
            </div>

            <div className="pt-4 space-y-2">
              <button className="w-full px-4 py-3 bg-text-primary text-bg-base rounded-lg font-medium text-sm">
                Export Request
              </button>
              <button className="w-full px-4 py-3 bg-bg-overlay border border-border-default text-text-primary rounded-lg font-medium text-sm">
                Copy cURL
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-status-info-bg border border-status-info/20 rounded-lg p-6">
        <h3 className="font-medium text-status-info mb-2">Mobile Adaptations</h3>
        <ul className="space-y-2 text-sm text-text-secondary">
          <li>• Bottom navigation instead of sidebar</li>
          <li>• Card-based layouts replace dense tables</li>
          <li>• Full-screen drawers for details</li>
          <li>• Touch-optimized tap targets (minimum 44px)</li>
          <li>• Swipe gestures for quick actions</li>
          <li>• Simplified filters with bottom sheets</li>
        </ul>
      </div>
    </div>
  );
}
