import { FileX, AlertTriangle, ShieldOff, Wrench, Loader2 } from 'lucide-react';

export function StatesPage() {
  return (
    <div className="p-8 space-y-12 max-w-7xl">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Copy & States</h1>
        <p className="text-text-secondary">Empty states, errors, loading, permissions, and enterprise copy standards</p>
      </div>

      {/* Empty States */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Empty States</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-bg-elevated border border-border-default rounded-lg p-12 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-bg-overlay rounded-full flex items-center justify-center mb-4">
              <FileX className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">No requests found</h3>
            <p className="text-sm text-text-secondary mb-4 max-w-xs">
              No API requests match your current filters. Try adjusting your time range or clearing filters.
            </p>
            <button className="px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
              Clear Filters
            </button>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-lg p-12 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-bg-overlay rounded-full flex items-center justify-center mb-4">
              <FileX className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">No incidents yet</h3>
            <p className="text-sm text-text-secondary mb-4 max-w-xs">
              No incidents have been created. Incidents can be created manually or from error fingerprints.
            </p>
            <button className="px-4 py-2 bg-text-primary text-bg-base rounded-lg font-medium hover:bg-text-primary/90 transition-colors">
              Create Incident
            </button>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-lg p-12 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-bg-overlay rounded-full flex items-center justify-center mb-4">
              <FileX className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">No errors detected</h3>
            <p className="text-sm text-text-secondary max-w-xs">
              All systems operating normally. No error fingerprints detected in the selected time range.
            </p>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-lg p-12 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-bg-overlay rounded-full flex items-center justify-center mb-4">
              <FileX className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">No users found</h3>
            <p className="text-sm text-text-secondary mb-4 max-w-xs">
              No users match your search criteria. Try a different wallet address or adjust filters.
            </p>
            <button className="px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
              Clear Search
            </button>
          </div>
        </div>
      </section>

      {/* Error States */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Error States</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-bg-elevated border border-status-error/20 rounded-lg p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-status-error-bg rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-status-error" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">Failed to load data</h3>
            <p className="text-sm text-text-secondary mb-4 max-w-xs">
              Unable to fetch request data. This might be a temporary network issue.
            </p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-text-primary text-bg-base rounded-lg font-medium hover:bg-text-primary/90 transition-colors">
                Retry
              </button>
              <button className="px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
                View Incident
              </button>
            </div>
          </div>

          <div className="bg-bg-elevated border border-status-error/20 rounded-lg p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-status-error-bg rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-status-error" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">API timeout</h3>
            <p className="text-sm text-text-secondary mb-4 max-w-xs">
              The request took too long to respond. The system may be experiencing high load.
            </p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-text-primary text-bg-base rounded-lg font-medium hover:bg-text-primary/90 transition-colors">
                Try Again
              </button>
            </div>
            <p className="text-xs text-text-muted mt-3">
              Error ID: <code className="font-mono">err_timeout_8x7k</code>
            </p>
          </div>
        </div>
      </section>

      {/* Permission Denied */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Permission Denied State</h2>
        
        <div className="bg-bg-elevated border border-status-warning/20 rounded-lg p-12 flex flex-col items-center text-center max-w-2xl">
          <div className="w-16 h-16 bg-status-warning-bg rounded-full flex items-center justify-center mb-4">
            <ShieldOff className="w-8 h-8 text-status-warning" />
          </div>
          <h3 className="font-semibold text-text-primary mb-2">Insufficient permissions</h3>
          <p className="text-sm text-text-secondary mb-4 max-w-md">
            Your role (<code className="text-text-primary">Viewer</code>) does not have permission to perform this action. 
            Administrative actions require <code className="text-text-primary">Operator</code> or <code className="text-text-primary">Admin</code> access.
          </p>
          <p className="text-xs text-text-muted">
            Contact your system administrator to request elevated permissions.
          </p>
        </div>
      </section>

      {/* Maintenance State */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Maintenance State</h2>
        
        <div className="bg-bg-elevated border border-status-info/20 rounded-lg p-12 flex flex-col items-center text-center max-w-2xl">
          <div className="w-16 h-16 bg-status-info-bg rounded-full flex items-center justify-center mb-4">
            <Wrench className="w-8 h-8 text-status-info" />
          </div>
          <h3 className="font-semibold text-text-primary mb-2">Scheduled maintenance</h3>
          <p className="text-sm text-text-secondary mb-4 max-w-md">
            The SNE Labs API Console will undergo scheduled maintenance on <strong className="text-text-primary">January 15, 2026 from 02:00-04:00 UTC</strong>. 
            The console will be temporarily unavailable during this window.
          </p>
          <p className="text-xs text-text-muted">
            API services will continue operating normally. Only the console interface will be affected.
          </p>
        </div>
      </section>

      {/* Loading States */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Loading States</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-bg-elevated border border-border-default rounded-lg p-8 space-y-4">
            <h4 className="font-medium text-text-primary mb-4">Skeleton Loaders</h4>
            <div className="space-y-3">
              <div className="h-4 bg-bg-overlay rounded animate-pulse w-3/4"></div>
              <div className="h-4 bg-bg-overlay rounded animate-pulse w-1/2"></div>
              <div className="h-4 bg-bg-overlay rounded animate-pulse w-5/6"></div>
              <div className="h-px bg-border-subtle my-3"></div>
              <div className="flex gap-3">
                <div className="h-16 bg-bg-overlay rounded animate-pulse flex-1"></div>
                <div className="h-16 bg-bg-overlay rounded animate-pulse flex-1"></div>
              </div>
            </div>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-lg p-8 flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-status-info animate-spin mb-4" />
            <h4 className="font-medium text-text-primary mb-2">Loading data...</h4>
            <p className="text-sm text-text-secondary">Please wait while we fetch your data</p>
          </div>
        </div>
      </section>

      {/* Enterprise Copy Standards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Enterprise Copy Standards</h2>
        
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6 space-y-4">
          <div>
            <h4 className="font-medium text-text-primary mb-2">Tone & Voice</h4>
            <ul className="space-y-2 text-sm text-text-secondary pl-6">
              <li>• Direct and technical — assume operator expertise</li>
              <li>• No marketing fluff or exclamation marks</li>
              <li>• Use precise terminology (e.g., "fingerprint" not "error type")</li>
              <li>• Always provide actionable next steps</li>
            </ul>
          </div>

          <div className="h-px bg-border-subtle"></div>

          <div>
            <h4 className="font-medium text-text-primary mb-2">Button Copy</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Primary actions:</span>
                <code className="text-text-primary bg-bg-overlay px-2 py-1 rounded">Create Incident</code>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Secondary actions:</span>
                <code className="text-text-primary bg-bg-overlay px-2 py-1 rounded">View Details</code>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Destructive actions:</span>
                <code className="text-status-error bg-status-error-bg px-2 py-1 rounded">Suspend User</code>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Cancel/dismiss:</span>
                <code className="text-text-primary bg-bg-overlay px-2 py-1 rounded">Cancel</code>
              </div>
            </div>
          </div>

          <div className="h-px bg-border-subtle"></div>

          <div>
            <h4 className="font-medium text-text-primary mb-2">Confirmation Dialogs</h4>
            <div className="bg-bg-overlay border border-border-default rounded-lg p-4 text-sm space-y-2">
              <p className="text-text-primary font-medium">Always include:</p>
              <ul className="space-y-1 text-text-secondary pl-6">
                <li>• Clear action name in title</li>
                <li>• Affected resource (wallet address, incident ID)</li>
                <li>• Consequences of action</li>
                <li>• Typed confirmation for destructive actions</li>
                <li>• Required reason field (audit trail)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
