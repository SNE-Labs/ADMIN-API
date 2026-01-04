export function DesignSystemPage() {
  return (
    <div className="p-8 space-y-12 max-w-7xl">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Design System</h1>
        <p className="text-text-secondary">Dark industrial premium · Bloomberg-inspired · High information density</p>
      </div>

      {/* Color System */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Color Tokens</h2>
        
        <div>
          <h3 className="text-lg font-medium text-text-primary mb-4">Background System (3 levels)</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="h-24 bg-bg-base border border-border-default rounded-lg"></div>
              <div className="text-sm font-mono text-text-secondary">--bg-base</div>
              <div className="text-xs text-text-muted">#0a0a0f</div>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-bg-elevated border border-border-default rounded-lg"></div>
              <div className="text-sm font-mono text-text-secondary">--bg-elevated</div>
              <div className="text-xs text-text-muted">#12121a</div>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-bg-overlay border border-border-default rounded-lg"></div>
              <div className="text-sm font-mono text-text-secondary">--bg-overlay</div>
              <div className="text-xs text-text-muted">#1a1a24</div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-text-primary mb-4">Text System (3 levels)</h3>
          <div className="bg-bg-elevated border border-border-default rounded-lg p-6 space-y-3">
            <div className="text-text-primary">Primary Text — #e8e8ed — Main content, headings, labels</div>
            <div className="text-text-secondary">Secondary Text — #9a9aaa — Descriptions, metadata</div>
            <div className="text-text-muted">Muted Text — #5a5a6a — Timestamps, tertiary info</div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-text-primary mb-4">Status Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-status-success-bg border border-status-success/20 rounded-lg p-4">
              <div className="w-8 h-8 bg-status-success rounded mb-2"></div>
              <div className="text-sm font-medium text-status-success">Success</div>
              <div className="text-xs text-text-muted">#22c55e</div>
            </div>
            <div className="bg-status-warning-bg border border-status-warning/20 rounded-lg p-4">
              <div className="w-8 h-8 bg-status-warning rounded mb-2"></div>
              <div className="text-sm font-medium text-status-warning">Warning</div>
              <div className="text-xs text-text-muted">#f59e0b</div>
            </div>
            <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
              <div className="w-8 h-8 bg-status-error rounded mb-2"></div>
              <div className="text-sm font-medium text-status-error">Error</div>
              <div className="text-xs text-text-muted">#ef4444</div>
            </div>
            <div className="bg-status-info-bg border border-status-info/20 rounded-lg p-4">
              <div className="w-8 h-8 bg-status-info rounded mb-2"></div>
              <div className="text-sm font-medium text-status-info">Info</div>
              <div className="text-xs text-text-muted">#3b82f6</div>
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Typography</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6 space-y-6">
          <div>
            <h1 className="mb-2">H1 Heading — 30px / 600 / -0.02em</h1>
            <p className="text-sm text-text-muted">Used for page titles</p>
          </div>
          <div>
            <h2 className="mb-2">H2 Heading — 24px / 600 / -0.01em</h2>
            <p className="text-sm text-text-muted">Used for section headers</p>
          </div>
          <div>
            <h3 className="mb-2">H3 Heading — 20px / 600</h3>
            <p className="text-sm text-text-muted">Used for subsections</p>
          </div>
          <div>
            <h4 className="mb-2">H4 Heading — 16px / 500</h4>
            <p className="text-sm text-text-muted">Used for card titles</p>
          </div>
          <div>
            <p className="mb-2">Body Text — 14px / 400 / Inter</p>
            <p className="text-sm text-text-muted">Default text size for all content</p>
          </div>
          <div>
            <code className="bg-bg-overlay px-2 py-1 rounded text-sm">Monospace — JetBrains Mono / Fira Code</code>
            <p className="text-sm text-text-muted mt-2">Used for IDs, request IDs, wallet addresses, code</p>
          </div>
        </div>
      </section>

      {/* Spacing & Layout */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Spacing & Layout</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
            <h3 className="text-lg font-medium text-text-primary mb-4">Radius System</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-status-info rounded-sm"></div>
                <div className="text-sm">sm: 8px</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-status-success rounded-md"></div>
                <div className="text-sm">md: 12px</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-status-warning rounded-lg"></div>
                <div className="text-sm">lg: 16px</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-status-error rounded-xl"></div>
                <div className="text-sm">xl: 20px</div>
              </div>
            </div>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
            <h3 className="text-lg font-medium text-text-primary mb-4">Spacing System</h3>
            <div className="space-y-2 text-sm text-text-secondary">
              <div>Base unit: 8pt (0.5rem)</div>
              <div>• 1x = 8px (0.5rem)</div>
              <div>• 2x = 16px (1rem)</div>
              <div>• 3x = 24px (1.5rem)</div>
              <div>• 4x = 32px (2rem)</div>
              <div>• 6x = 48px (3rem)</div>
              <div>• 8x = 64px (4rem)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Borders */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Borders & Separators</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6 space-y-4">
          <div className="space-y-2">
            <div className="h-px bg-border-subtle"></div>
            <div className="text-sm text-text-muted">Subtle: rgba(255, 255, 255, 0.06)</div>
          </div>
          <div className="space-y-2">
            <div className="h-px bg-border-default"></div>
            <div className="text-sm text-text-muted">Default: rgba(255, 255, 255, 0.1)</div>
          </div>
          <div className="space-y-2">
            <div className="h-px bg-border-emphasis"></div>
            <div className="text-sm text-text-muted">Emphasis: rgba(255, 255, 255, 0.15)</div>
          </div>
        </div>
      </section>

      {/* Motion */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Motion Specifications</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center py-2 border-b border-border-subtle">
              <span className="text-text-primary">Drawer slide-in/out</span>
              <span className="text-text-secondary">180–220ms</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border-subtle">
              <span className="text-text-primary">Hover/press states</span>
              <span className="text-text-secondary">120ms</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border-subtle">
              <span className="text-text-primary">Skeleton shimmer</span>
              <span className="text-text-secondary">Subtle, continuous</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-text-primary">Animation style</span>
              <span className="text-text-secondary">Snappy, no bounce</span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid System */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Grid System</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <p className="text-text-secondary mb-4">12-column grid with consistent gutters</p>
          <div className="grid grid-cols-12 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-16 bg-status-info/20 border border-status-info/40 rounded flex items-center justify-center text-xs text-status-info">
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
