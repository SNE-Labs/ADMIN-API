export function PrototypesPage() {
  return (
    <div className="p-8 space-y-12 max-w-7xl">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Prototypes & Flows</h1>
        <p className="text-text-secondary">Critical user journeys and interaction patterns</p>
      </div>

      {/* Flow 1 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Flow 1: Error Triage → Incident Creation</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-info rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Navigate to Errors page</h4>
                <p className="text-sm text-text-secondary">User sees list of errors grouped by fingerprint with occurrence counts</p>
                <div className="mt-3 bg-bg-overlay border border-border-default rounded-lg p-4">
                  <div className="text-xs text-text-muted mb-2">Visual: Table showing error fingerprints</div>
                  <code className="text-xs text-status-error bg-status-error-bg px-2 py-1 rounded">IndexOutOfBounds:line:342</code>
                  <span className="text-xs text-text-muted ml-2">127 occurrences</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="text-text-muted">↓</div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-info rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Click error row to open detail drawer</h4>
                <p className="text-sm text-text-secondary">Drawer slides in from right (200ms) showing full error context</p>
                <div className="mt-3 bg-bg-overlay border border-border-default rounded-lg p-4 text-sm space-y-2">
                  <div><span className="text-text-muted">Tabs:</span> Overview | Stack Trace | Occurrences | Timeline</div>
                  <div><span className="text-text-muted">Shows:</span> Fingerprint, affected endpoints, stats, stack trace preview</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="text-text-muted">↓</div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-info rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Click "Create Incident" button</h4>
                <p className="text-sm text-text-secondary">Modal appears with pre-filled error context</p>
                <div className="mt-3 bg-bg-overlay border border-border-default rounded-lg p-4">
                  <button className="w-full px-4 py-2 bg-status-error text-text-primary rounded-lg font-medium">
                    Create Incident
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="text-text-muted">↓</div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-success rounded-full flex items-center justify-center text-white text-sm font-bold">✓</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Navigate to incident detail page</h4>
                <p className="text-sm text-text-secondary">User lands on newly created incident with timeline, impact metrics, and correlation to original error</p>
                <div className="mt-3 bg-status-success-bg border border-status-success/20 rounded-lg p-3 text-sm text-status-success">
                  ✓ Incident created successfully → inc_001
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flow 2 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Flow 2: Request ID Investigation</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-info rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Paste request_id in global search</h4>
                <p className="text-sm text-text-secondary">Top bar search instantly finds matching request</p>
                <div className="mt-3 bg-bg-overlay border border-border-default rounded-lg p-3">
                  <input
                    type="text"
                    value="req_8x7k2m"
                    readOnly
                    className="w-full bg-transparent text-text-primary text-sm font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center text-text-muted">↓</div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-info rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Request detail drawer opens</h4>
                <p className="text-sm text-text-secondary">Full request context: headers, params, response, wallet, timing</p>
              </div>
            </div>

            <div className="flex items-center justify-center text-text-muted">↓</div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-info rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Click "View related logs"</h4>
                <p className="text-sm text-text-secondary">Correlation panel shows 8 related log entries</p>
              </div>
            </div>

            <div className="flex items-center justify-center text-text-muted">↓</div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-success rounded-full flex items-center justify-center text-white text-sm font-bold">✓</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Click wallet address to view user</h4>
                <p className="text-sm text-text-secondary">User drawer opens showing tier, entitlements, recent activity</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flow 3 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Flow 3: Administrative Action with Typed Confirm</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-warning rounded-full flex items-center justify-center text-white text-sm font-bold">!</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Admin navigates to user detail (Admin role only)</h4>
                <p className="text-sm text-text-secondary">Role-based UI shows admin-only action buttons</p>
              </div>
            </div>

            <div className="flex items-center justify-center text-text-muted">↓</div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-warning rounded-full flex items-center justify-center text-white text-sm font-bold">!</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Click "Set Tier / Expiry"</h4>
                <p className="text-sm text-text-secondary">Typed confirmation modal appears</p>
                <div className="mt-3 bg-bg-overlay border border-border-default rounded-lg p-4 space-y-3">
                  <div className="text-xs text-text-secondary">Type <code className="text-status-error">CONFIRM</code> to proceed:</div>
                  <input
                    type="text"
                    placeholder="Type CONFIRM"
                    className="w-full px-3 py-2 bg-bg-base border border-border-default rounded text-sm"
                  />
                  <textarea
                    placeholder="Reason (required)"
                    rows={2}
                    className="w-full px-3 py-2 bg-bg-base border border-border-default rounded text-sm resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center text-text-muted">↓</div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-status-success rounded-full flex items-center justify-center text-white text-sm font-bold">✓</div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-2">Action confirmed → Toast appears → Audit log entry created</h4>
                <p className="text-sm text-text-secondary">User sees success notification and can verify in Audit Log</p>
                <div className="mt-3 bg-status-success-bg border border-status-success/20 rounded-lg p-3 text-sm text-status-success">
                  ✓ User tier updated successfully. View in Audit Log →
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flow 4 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-text-primary">Flow 4: Context Switching (Product / Time Range)</h2>
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6">
          <div className="space-y-4 text-sm">
            <p className="text-text-secondary">
              When user changes <strong className="text-text-primary">Product scope</strong> (All → Radar) or <strong className="text-text-primary">Time range</strong> (1h → 24h) in Top Context Bar:
            </p>
            <ul className="space-y-2 text-text-secondary pl-6">
              <li>• All KPI cards update instantly (120ms transition)</li>
              <li>• Charts re-render with new data</li>
              <li>• Tables filter automatically</li>
              <li>• URL updates to preserve state</li>
              <li>• Visual feedback: subtle shimmer during load</li>
            </ul>
            <div className="bg-status-info-bg border border-status-info/20 rounded-lg p-3 text-status-info text-sm">
              Context changes apply globally across all tabs without losing navigation state
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
