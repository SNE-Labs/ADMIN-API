export function CoverPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-12">
        {/* Cover */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-status-info via-status-success to-status-warning rounded-2xl mb-6">
            <span className="text-white font-bold text-4xl">SN</span>
          </div>
          <h1 className="text-5xl font-bold text-text-primary tracking-tight">
            SNE Labs API Console
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Enterprise-grade observability and administration platform for radar.snelabs.space and snelabs.space APIs
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-text-muted">
            <span>v2.4.1</span>
            <span>•</span>
            <span>Updated 2026-01-04</span>
          </div>
        </div>

        {/* Product Vision */}
        <div className="bg-bg-elevated border border-border-default rounded-xl p-8">
          <h2 className="text-2xl font-semibold text-text-primary mb-4">Product Vision</h2>
          <p className="text-text-secondary leading-relaxed">
            A data-dense, Bloomberg-inspired operations console that empowers technical teams to monitor, 
            investigate, and manage SNE Labs API infrastructure with precision. Built for operators who need 
            instant access to deep system insights without sacrificing usability or speed.
          </p>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-bg-elevated border border-border-default rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-info-bg rounded-lg flex items-center justify-center">
                <span className="text-status-info text-lg">👁️</span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">Observability-First</h3>
            </div>
            <p className="text-text-secondary text-sm">
              Every metric, log, and event is accessible within 2 clicks. Real-time data streams with 
              intelligent correlation across services, requests, and users.
            </p>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-success-bg rounded-lg flex items-center justify-center">
                <span className="text-status-success text-lg">🛡️</span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">Safe-by-Default</h3>
            </div>
            <p className="text-text-secondary text-sm">
              Role-based access controls with typed confirmations for destructive actions. Every change 
              is audited and reversible. Config changes are deploy-controlled.
            </p>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-warning-bg rounded-lg flex items-center justify-center">
                <span className="text-status-warning text-lg">📊</span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">Data-Dense</h3>
            </div>
            <p className="text-text-secondary text-sm">
              Maximum information density without clutter. Tables show 20+ rows, KPIs include micro-trends, 
              and drawers provide full context without losing your place.
            </p>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-error-bg rounded-lg flex items-center justify-center">
                <span className="text-status-error text-lg">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">Fast Triage</h3>
            </div>
            <p className="text-text-secondary text-sm">
              From error alert to root cause in under 30 seconds. Automated correlation, fingerprinting, 
              and one-click incident creation streamline emergency response.
            </p>
          </div>

          <div className="bg-bg-elevated border border-border-default rounded-xl p-6 space-y-3 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-border-default rounded-lg flex items-center justify-center">
                <span className="text-text-primary text-lg">📝</span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">Audit Everything</h3>
            </div>
            <p className="text-text-secondary text-sm">
              Complete audit trail of all administrative actions. Who changed what, when, and why — 
              with before/after snapshots and reason codes required for sensitive operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
