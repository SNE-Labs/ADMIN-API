import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Shield, Ban, Key, History, AlertTriangle, RefreshCw } from 'lucide-react';
import { StatusBadge, TierBadge } from '../components/StatusBadge';
import { DataTable } from '../components/DataTable';
import { Drawer } from '../components/Drawer';
import { fetchUsersData } from '../data/mock-data';

export function UsersPage() {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const userRole = 'Admin'; // This would come from context in real app

  const { data: users = [], isLoading, error, refetch } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsersData,
    refetchInterval: 60000, // Refetch every minute
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Users & Entitlements</h1>
          <p className="text-text-secondary">Wallet-centric user management and access control</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-3 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
            Filters
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-status-error-bg border border-status-error/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-status-error">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Failed to load users data</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Please check your authentication or try again later.
          </p>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-bg-elevated border border-border-default rounded-lg">
        <DataTable
          columns={[
            { key: 'wallet', label: 'Wallet', width: '250px' },
            { key: 'tierBadge', label: 'Tier', width: '120px' },
            { key: 'expiry', label: 'Expiry', width: '120px' },
            { key: 'statusBadge', label: 'Status', width: '120px' },
            { key: 'last_seen', label: 'Last Seen', width: '180px' },
            { key: 'usage_24h', label: 'Usage (24h)', width: '120px', align: 'right' },
          ]}
          data={users.map(user => ({
            ...user,
            wallet: <code className="font-mono text-sm">{user.wallet}</code>,
            tierBadge: <TierBadge tier={user.tier} />,
            statusBadge: <StatusBadge status={user.status as any}>{user.status}</StatusBadge>,
          }))}
          onRowClick={setSelectedUser}
          isLoading={isLoading}
        />
      </div>

      {/* User Detail Drawer */}
      <Drawer
        isOpen={selectedUser !== null}
        onClose={() => setSelectedUser(null)}
        title="User Detail"
        width="lg"
      >
        {selectedUser && (
          <div className="p-6 space-y-6">
            {/* Tabs */}
            <div className="flex gap-1 bg-bg-overlay border border-border-default rounded-lg p-1">
              <button className="px-4 py-2 bg-bg-elevated text-text-primary rounded-md font-medium transition-colors">
                Overview
              </button>
              <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
                Activity
              </button>
              <button className="px-4 py-2 text-text-secondary hover:text-text-primary rounded-md transition-colors">
                Audit History
              </button>
            </div>

            {/* Wallet Address */}
            <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
              <div className="text-sm text-text-secondary mb-2">Wallet Address</div>
              <code className="text-text-primary font-mono break-all">{selectedUser.wallet}</code>
            </div>

            {/* Status Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-2">Tier</div>
                <TierBadge tier={selectedUser.tier} size="md" />
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-2">Status</div>
                <StatusBadge status={selectedUser.status} size="md">{selectedUser.status}</StatusBadge>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Expiry Date</div>
                <div className="text-text-primary">{selectedUser.expiry}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Last Seen</div>
                <div className="text-text-primary">{selectedUser.last_seen}</div>
              </div>
            </div>

            {/* Usage Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Usage (24h)</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedUser.usage_24h}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Usage (7d)</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedUser.usage_24h * 6}</div>
              </div>
              <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-1">Usage (30d)</div>
                <div className="text-2xl font-semibold text-text-primary">{selectedUser.usage_24h * 22}</div>
              </div>
            </div>

            {/* Entitlements */}
            <div>
              <h3 className="font-medium text-text-primary mb-3 flex items-center gap-2">
                <Key className="w-4 h-4" />
                Entitlements
              </h3>
              <div className="space-y-3">
                <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-text-primary">30-Day Access Pass</span>
                    <StatusBadge status="active">Active</StatusBadge>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                    <div className="text-text-muted">Transferable:</div>
                    <div className="text-text-primary">Yes</div>
                    <div className="text-text-muted">Chain:</div>
                    <div className="text-text-primary">Scroll</div>
                    <div className="text-text-muted">Token ID:</div>
                    <div className="text-text-primary font-mono">#1234</div>
                  </div>
                </div>

                <div className="bg-bg-elevated border border-border-default rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-text-primary">365-Day Access Pass</span>
                    <StatusBadge status="info">Pending</StatusBadge>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                    <div className="text-text-muted">Transferable:</div>
                    <div className="text-text-primary">Yes</div>
                    <div className="text-text-muted">Chain:</div>
                    <div className="text-text-primary">Scroll</div>
                    <div className="text-text-muted">Token ID:</div>
                    <div className="text-text-primary font-mono">—</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h3 className="font-medium text-text-primary mb-3 flex items-center gap-2">
                <History className="w-4 h-4" />
                Recent Activity
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between p-3 bg-bg-elevated border border-border-default rounded-lg">
                  <span className="text-text-primary">API Request</span>
                  <span className="text-text-muted">2 minutes ago</span>
                </div>
                <div className="flex justify-between p-3 bg-bg-elevated border border-border-default rounded-lg">
                  <span className="text-text-primary">Authentication</span>
                  <span className="text-text-muted">15 minutes ago</span>
                </div>
                <div className="flex justify-between p-3 bg-bg-elevated border border-border-default rounded-lg">
                  <span className="text-text-primary">Tier upgraded to Enterprise</span>
                  <span className="text-text-muted">2 hours ago</span>
                </div>
              </div>
            </div>

            {/* Role-based Actions */}
            <div className="pt-4 border-t border-border-default">
              <div className="flex items-center gap-2 mb-3 text-xs text-text-muted">
                <Shield className="w-3 h-3" />
                <span>Your role: {userRole}</span>
              </div>
              
              {userRole === 'Viewer' && (
                <div className="text-sm text-text-muted italic">Read-only access. No actions available.</div>
              )}

              {userRole === 'Operator' && (
                <div className="flex gap-3">
                  <button className="flex-1 px-4 py-2 bg-status-warning text-bg-base rounded-lg font-medium hover:bg-status-warning/90 transition-colors flex items-center justify-center gap-2">
                    <Ban className="w-4 h-4" />
                    Ban Temporarily
                  </button>
                  <button className="flex-1 px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
                    Revoke Session
                  </button>
                </div>
              )}

              {userRole === 'Admin' && (
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowConfirmDialog(true)}
                      className="flex-1 px-4 py-2 bg-text-primary text-bg-base rounded-lg font-medium hover:bg-text-primary/90 transition-colors"
                    >
                      Set Tier / Expiry
                    </button>
                    <button className="flex-1 px-4 py-2 bg-bg-overlay hover:bg-bg-base border border-border-default text-text-primary rounded-lg font-medium transition-colors">
                      Revoke Session
                    </button>
                  </div>
                  <button className="w-full px-4 py-2 bg-status-error text-text-primary rounded-lg font-medium hover:bg-status-error/90 transition-colors flex items-center justify-center gap-2">
                    <Ban className="w-4 h-4" />
                    Suspend User
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </Drawer>

      {/* Typed Confirm Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-bg-overlay border border-border-default rounded-lg max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">Confirm Tier Change</h3>
            <p className="text-sm text-text-secondary">
              You are about to change the tier for <code className="text-text-primary">{selectedUser?.wallet.slice(0, 10)}...</code>
            </p>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">New Tier</label>
                <select className="w-full px-3 py-2 bg-bg-base border border-border-default rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-border-emphasis">
                  <option>Free</option>
                  <option>Pro</option>
                  <option>Enterprise</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Type <code className="text-status-error">CONFIRM</code> to proceed
                </label>
                <input
                  type="text"
                  placeholder="Type CONFIRM"
                  className="w-full px-3 py-2 bg-bg-base border border-border-default rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-border-emphasis"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Reason (Required)</label>
                <textarea
                  placeholder="Enter reason for this change..."
                  rows={3}
                  className="w-full px-3 py-2 bg-bg-base border border-border-default rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-border-emphasis resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowConfirmDialog(false)}
                className="flex-1 px-4 py-2 bg-bg-base hover:bg-bg-elevated border border-border-default text-text-primary rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-2 bg-status-error text-text-primary rounded-lg font-medium hover:bg-status-error/90 transition-colors">
                Confirm Change
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
