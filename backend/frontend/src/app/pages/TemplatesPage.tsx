export function TemplatesPage() {
  return (
    <div className="p-8 space-y-12 max-w-7xl">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">App Shell & Templates</h1>
        <p className="text-text-secondary">Consistent layout patterns for all console screens</p>
      </div>

      {/* App Shell */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">App Shell Structure</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="space-y-4 text-text-secondary">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-status-info rounded flex items-center justify-center text-xs text-white font-bold">1</div>
              <div>
                <h4 className="font-medium text-text-primary">Sidebar (Fixed, 256px)</h4>
                <p className="text-sm mt-1">Always visible navigation with logo, main sections, and version info</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-status-success rounded flex items-center justify-center text-xs text-white font-bold">2</div>
              <div>
                <h4 className="font-medium text-text-primary">Top Context Bar (Sticky, 64px)</h4>
                <p className="text-sm mt-1">Global controls: Product scope, Environment badge, Time range, Search, Quick actions, User info</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-status-warning rounded flex items-center justify-center text-xs text-white font-bold">3</div>
              <div>
                <h4 className="font-medium text-text-primary">Content Area (Scrollable)</h4>
                <p className="text-sm mt-1">Main page content with responsive padding and max-width constraints</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-status-error rounded flex items-center justify-center text-xs text-white font-bold">4</div>
              <div>
                <h4 className="font-medium text-text-primary">Right Drawer (Overlay, 640px-1024px)</h4>
                <p className="text-sm mt-1">Detail panels that slide from right, with header, tabs, scrollable content, and action footer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Page Templates</h2>
        
        <div className="grid grid-cols-2 gap-6">
          {/* Template 1 */}
          <div className="bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
            <div className="bg-bg-overlay border-b border-border-default p-4">
              <h3 className="font-medium text-text-primary">List + Filters + Table</h3>
              <p className="text-sm text-text-muted mt-1">Requests, Errors, Users, Logs, Audit</p>
            </div>
            <div className="p-4 space-y-3">
              <div className="h-8 bg-bg-overlay rounded w-full"></div>
              <div className="h-2 bg-border-subtle"></div>
              <div className="space-y-2">
                <div className="h-6 bg-bg-overlay rounded w-full"></div>
                <div className="h-6 bg-bg-overlay rounded w-full"></div>
                <div className="h-6 bg-bg-overlay rounded w-full"></div>
                <div className="h-6 bg-bg-overlay rounded w-full"></div>
              </div>
            </div>
          </div>

          {/* Template 2 */}
          <div className="bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
            <div className="bg-bg-overlay border-b border-border-default p-4">
              <h3 className="font-medium text-text-primary">Dashboard</h3>
              <p className="text-sm text-text-muted mt-1">Overview, Service health</p>
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="h-16 bg-bg-overlay rounded"></div>
                <div className="h-16 bg-bg-overlay rounded"></div>
                <div className="h-16 bg-bg-overlay rounded"></div>
                <div className="h-16 bg-bg-overlay rounded"></div>
              </div>
              <div className="h-24 bg-bg-overlay rounded"></div>
            </div>
          </div>

          {/* Template 3 */}
          <div className="bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
            <div className="bg-bg-overlay border-b border-border-default p-4">
              <h3 className="font-medium text-text-primary">Detail Drawer</h3>
              <p className="text-sm text-text-muted mt-1">Request detail, User detail, Error detail</p>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex gap-2">
                <div className="h-6 bg-status-info-bg rounded flex-1"></div>
                <div className="h-6 bg-bg-overlay rounded flex-1"></div>
                <div className="h-6 bg-bg-overlay rounded flex-1"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-bg-overlay rounded w-3/4"></div>
                <div className="h-4 bg-bg-overlay rounded w-1/2"></div>
                <div className="h-4 bg-bg-overlay rounded w-full"></div>
                <div className="h-4 bg-bg-overlay rounded w-2/3"></div>
              </div>
              <div className="h-px bg-border-subtle"></div>
              <div className="flex gap-2">
                <div className="h-8 bg-text-primary rounded flex-1"></div>
                <div className="h-8 bg-bg-overlay rounded flex-1"></div>
              </div>
            </div>
          </div>

          {/* Template 4 */}
          <div className="bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
            <div className="bg-bg-overlay border-b border-border-default p-4">
              <h3 className="font-medium text-text-primary">Config Read-only</h3>
              <p className="text-sm text-text-muted mt-1">Rate limits, Cache TTL, Feature flags</p>
            </div>
            <div className="p-4 space-y-3">
              <div className="bg-status-warning-bg border border-status-warning/20 rounded p-2">
                <div className="h-3 bg-status-warning/40 rounded w-3/4"></div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <div className="h-4 bg-bg-overlay rounded w-1/3"></div>
                  <div className="h-4 bg-bg-overlay rounded w-1/4"></div>
                </div>
                <div className="flex justify-between">
                  <div className="h-4 bg-bg-overlay rounded w-1/3"></div>
                  <div className="h-4 bg-bg-overlay rounded w-1/4"></div>
                </div>
                <div className="flex justify-between">
                  <div className="h-4 bg-bg-overlay rounded w-1/3"></div>
                  <div className="h-4 bg-bg-overlay rounded w-1/4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Behavior */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Responsive Behavior</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="px-2 py-1 bg-status-info-bg text-status-info rounded font-mono text-xs">1440+</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-1">Desktop (Default)</h4>
                <p className="text-text-secondary">Full sidebar + top bar + content. Drawers slide from right at 640-1024px width.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="px-2 py-1 bg-status-success-bg text-status-success rounded font-mono text-xs">768-1439</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-1">Tablet</h4>
                <p className="text-text-secondary">Collapsible sidebar, full top bar, optimized table columns. Drawers at 100% width.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="px-2 py-1 bg-status-warning-bg text-status-warning rounded font-mono text-xs">390-767</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-1">Mobile</h4>
                <p className="text-text-secondary">Bottom nav or drawer menu, simplified top bar, card-based lists instead of tables. Drawers full-screen.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
