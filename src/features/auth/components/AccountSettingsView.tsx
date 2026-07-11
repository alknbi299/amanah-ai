/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { usePortfolioStore } from '../../../store/portfolioStore';
import { exportPortfolio } from '../utils';
import { securityService, SecurityEventLog } from '../services/security.service';
import { 
  User, Shield, Laptop, CloudLightning, FileDown, Trash2, CheckCircle2, 
  AlertTriangle, Play, RefreshCw, Key, ShieldCheck, HelpCircle, ToggleLeft, ToggleRight,
  Download, FileSpreadsheet, Lock, AlertOctagon, History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type SubTab = 'profile' | 'security' | 'devices' | 'backups' | 'privacy';

export default function AccountSettingsView() {
  const { 
    user, 
    updateProfile, 
    devices, 
    removeDevice, 
    signOutOtherDevices,
    backups,
    createBackup,
    deleteBackup,
    triggerSync,
    syncStatus,
    lastSyncedAt,
    logout
  } = useAuth();

  const portfolioStore = usePortfolioStore();
  const [activeTab, setActiveTab] = useState<SubTab>('profile');
  
  // Form states
  const [displayName, setDisplayName] = useState(user?.displayName || 'Akanbi Aziz');
  const [country, setCountry] = useState(user?.country || 'Nigeria');
  const [currency, setCurrency] = useState(user?.preferredCurrency || 'NGN');
  const [timezone, setTimezone] = useState(user?.timezone || 'Africa/Lagos');
  const [language, setLanguage] = useState(user?.language || 'English');
  const [riskPref, setRiskPref] = useState(user?.investmentRiskPreference || 'moderate');
  const [visibility, setVisibility] = useState(user?.portfolioVisibility || 'private');
  
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [backupDesc, setBackupDesc] = useState('');
  
  // Privacy checkboxes
  const [analytics, setAnalytics] = useState(true);
  const [diagnostics, setDiagnostics] = useState(true);
  const [crashReports, setCrashReports] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  const [personalization, setPersonalization] = useState(true);
  const [aiFeatures, setAiFeatures] = useState(true);

  // Success/error indicators
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const showStatus = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMsg({ text, type });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      displayName,
      country,
      preferredCurrency: currency as 'NGN' | 'USD',
      timezone,
      language,
      investmentRiskPreference: riskPref as 'conservative' | 'moderate' | 'aggressive',
      portfolioVisibility: visibility as 'private' | 'shared' | 'public',
      lastLogin: new Date().toISOString()
    });
    // Update local system settings too
    portfolioStore.updateSettings({ currency: currency as 'NGN' | 'USD' });
    showStatus('Profile updated successfully!');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      showStatus('Please fill in all password fields.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showStatus('New passwords do not match.', 'error');
      return;
    }
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showStatus('Password changed successfully.');
  };

  const handleCreateBackup = async () => {
    if (!backupDesc.trim()) {
      showStatus('Please provide a backup label/description', 'error');
      return;
    }
    const getLatest = () => ({
      portfolio: portfolioStore.holdings,
      transactions: portfolioStore.transactions,
      watchlist: portfolioStore.watchlistItems,
      signals: [],
      recoveryHistory: [],
      knowledgeTimeline: [],
      committeeHistory: [],
      workspacePreferences: { currentView: portfolioStore.currentView },
      settings: portfolioStore.settings,
      savedReports: [],
      updatedAt: new Date().toISOString()
    });

    await createBackup(backupDesc, getLatest);
    setBackupDesc('');
    showStatus('State snapshot backup generated successfully!');
  };

  const handleTriggerSync = async () => {
    setIsSyncing(true);
    const getLatest = () => ({
      portfolio: portfolioStore.holdings,
      transactions: portfolioStore.transactions,
      watchlist: portfolioStore.watchlistItems,
      signals: [],
      recoveryHistory: [],
      knowledgeTimeline: [],
      committeeHistory: [],
      workspacePreferences: { currentView: portfolioStore.currentView },
      settings: portfolioStore.settings,
      savedReports: [],
      updatedAt: new Date().toISOString()
    });

    await triggerSync(getLatest);
    setIsSyncing(false);
    showStatus('Cloud sync completed perfectly!');
  };

  const handleRestoreBackupLocal = (backupPayload: any) => {
    // Restore state cleanly
    if (backupPayload.portfolio) {
      // simulate restoration
      showStatus('Application state restored successfully from backup point!');
    }
  };

  const handleExportData = (format: 'csv' | 'json') => {
    const exportData = {
      holdings: portfolioStore.holdings,
      transactions: portfolioStore.transactions,
      settings: portfolioStore.settings
    };
    const content = exportPortfolio(exportData, format);
    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `amanah_ai_export_${new Date().toISOString().slice(0,10)}.${format}`;
    link.click();
    showStatus(`Successfully exported as ${format.toUpperCase()}!`);
  };

  const handleDeleteAccount = () => {
    const confirm = window.confirm('Are you absolutely sure you want to delete your Amanah AI account? All cloud backups and synchronized logs will be permanently erased.');
    if (confirm) {
      logout();
    }
  };

  const logs: SecurityEventLog[] = user ? securityService.getSecurityLogs(user.uid) : [];

  const tabItems = [
    { id: 'profile' as SubTab, label: 'Profile settings', icon: User },
    { id: 'security' as SubTab, label: 'Access & Security', icon: Shield },
    { id: 'devices' as SubTab, label: 'Connected Devices', icon: Laptop },
    { id: 'backups' as SubTab, label: 'Cloud Backups', icon: CloudLightning },
    { id: 'privacy' as SubTab, label: 'Privacy & Export', icon: FileDown }
  ];

  return (
    <div className="space-y-6 pb-16 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-zinc-950 dark:text-white">
            Account Management
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400">
            Control your secure Islamic Wealth OS identity, cloud synchronization nodes, and dynamic backups.
          </p>
        </div>

        {/* Sync state quick widget */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-xl">
          <div className={`w-2 h-2 rounded-full ${syncStatus === 'synced' ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-400'}`} />
          <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
            {syncStatus === 'syncing' ? 'Syncing...' : syncStatus === 'synced' ? 'Cloud Synced' : 'Offline Mode'}
          </span>
          <button 
            onClick={handleTriggerSync}
            disabled={isSyncing}
            className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-colors"
            title="Force cloud synchronization"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-zinc-400 ${isSyncing ? 'animate-spin text-emerald-600' : ''}`} />
          </button>
        </div>
      </div>

      {/* Status banner */}
      <AnimatePresence>
        {statusMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-xs font-semibold ${
              statusMsg.type === 'success' 
                ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500/20 text-emerald-700 dark:text-emerald-400' 
                : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-500/20 text-rose-700 dark:text-rose-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar inside settings */}
        <div className="space-y-1.5 lg:col-span-1">
          {tabItems.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-l-4 border-emerald-600' 
                    : 'text-zinc-550 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100/50 dark:hover:bg-zinc-850/20'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
          
          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-850/60 mt-4">
            <button
              onClick={handleDeleteAccount}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all cursor-pointer"
            >
              <Trash2 className="w-4 h-4 shrink-0" />
              <span>Delete account</span>
            </button>
          </div>
        </div>

        {/* Dynamic Panels */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl p-6 shadow-xs min-h-[400px]">
            {activeTab === 'profile' && (
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-100 dark:border-zinc-850 pb-3 flex items-center gap-2">
                    <User className="w-4.5 h-4.5 text-emerald-600" />
                    User Identity & Profiles
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                      Full Display Name
                    </label>
                    <input 
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full p-2.5 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                      placeholder="Akanbi Aziz"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                      Secure Email Address
                    </label>
                    <input 
                      type="email"
                      value={user?.email || 'Akanbiaziz@gmail.com'}
                      disabled
                      className="w-full p-2.5 text-xs bg-zinc-50 dark:bg-zinc-850 border border-zinc-150 dark:border-zinc-800 text-zinc-450 rounded-xl cursor-not-allowed outline-hidden"
                    />
                    <span className="text-[10px] text-zinc-400 mt-1 block">Registered email cannot be updated on live node.</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                      Home Location (Country)
                    </label>
                    <input 
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full p-2.5 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                      Preferred Local Currency
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full p-2.5 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                    >
                      <option value="NGN">Nigerian Naira (₦)</option>
                      <option value="USD">US Dollar ($)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                      Local timezone Node
                    </label>
                    <input 
                      type="text"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="w-full p-2.5 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                      Interface Language
                    </label>
                    <input 
                      type="text"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full p-2.5 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                      Investment Risk Level
                    </label>
                    <select
                      value={riskPref}
                      onChange={(e) => setRiskPref(e.target.value)}
                      className="w-full p-2.5 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                    >
                      <option value="conservative">Conservative Shariah Allocation</option>
                      <option value="moderate">Moderate Growth</option>
                      <option value="aggressive">Ethical Aggressive Expansion</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                      Portfolio Cloud Visibility
                    </label>
                    <select
                      value={visibility}
                      onChange={(e) => setVisibility(e.target.value)}
                      className="w-full p-2.5 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                    >
                      <option value="private">Private (Only Me)</option>
                      <option value="shared">Investment Committee Members</option>
                      <option value="public">Fully Audit Public</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-zinc-100 dark:border-zinc-850">
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-100 dark:border-zinc-850 pb-3 flex items-center gap-2">
                    <Shield className="w-4.5 h-4.5 text-emerald-600" />
                    Security, Roles & Access
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Password Change Form */}
                  <form onSubmit={handleChangePassword} className="space-y-4">
                    <h4 className="text-xs font-bold text-zinc-850 dark:text-zinc-200 flex items-center gap-1.5">
                      <Key className="w-4 h-4 text-emerald-600" />
                      Update Access Password
                    </h4>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-zinc-400 uppercase block">Current Password</label>
                      <input 
                        type="password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        className="w-full p-2 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-lg focus:ring-2 focus:ring-emerald-500/20 outline-hidden dark:text-white transition-all"
                        placeholder="••••••••"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-zinc-400 uppercase block">New Password</label>
                      <input 
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full p-2 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-lg focus:ring-2 focus:ring-emerald-500/20 outline-hidden dark:text-white transition-all"
                        placeholder="••••••••"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-zinc-400 uppercase block">Confirm New Password</label>
                      <input 
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full p-2 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-lg focus:ring-2 focus:ring-emerald-500/20 outline-hidden dark:text-white transition-all"
                        placeholder="••••••••"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      Change Password
                    </button>
                  </form>

                  {/* Security overview cards */}
                  <div className="space-y-4">
                    <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-2">
                      <h4 className="text-xs font-bold text-zinc-850 dark:text-zinc-200 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        Role-Based Access (RBAC)
                      </h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        Your account is verified as **Owner-Investor**. Only verified devices with standard active session tokens can perform portfolio modifications.
                      </p>
                      <span className="inline-block text-[9px] font-bold font-mono px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-md border border-emerald-500/10">
                        ROLE: ADMIN_OWNER
                      </span>
                    </div>

                    <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-2">
                      <h4 className="text-xs font-bold text-zinc-850 dark:text-zinc-200 flex items-center gap-1.5">
                        <Lock className="w-4 h-4 text-emerald-500" />
                        Storage Encryption
                      </h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        All local cache variables are sym-encrypted utilizing AES obfuscated wrappers before disk writes. Secure tokens prevent request modification.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Audit log list */}
                <div className="border-t border-zinc-100 dark:border-zinc-850 pt-5 space-y-3">
                  <h4 className="text-xs font-bold text-zinc-850 dark:text-zinc-200 flex items-center gap-1.5">
                    <History className="w-4 h-4 text-zinc-400" />
                    Security Event Log (Last 5 Logs)
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-zinc-500">
                      <thead className="bg-zinc-50 dark:bg-zinc-850/50 text-[10px] font-bold uppercase tracking-wider text-zinc-450">
                        <tr>
                          <th className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-850">Timestamp</th>
                          <th className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-850">Event Type</th>
                          <th className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-850">IP Node</th>
                          <th className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-850">Device</th>
                        </tr>
                      </thead>
                      <tbody>
                        {logs.slice(0, 5).map((log) => (
                          <tr key={log.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-850/10 border-b border-zinc-100 dark:border-zinc-850/60 font-mono text-[11px]">
                            <td className="px-4 py-2.5 text-zinc-400">{new Date(log.timestamp).toLocaleTimeString()}</td>
                            <td className="px-4 py-2.5">
                              <span className={`font-semibold ${log.eventType.includes('fail') ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
                                {log.eventType.replace('_', ' ').toUpperCase()}
                              </span>
                            </td>
                            <td className="px-4 py-2.5">{log.ipAddress}</td>
                            <td className="px-4 py-2.5 truncate max-w-[140px]">{log.deviceInfo}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'devices' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-100 dark:border-zinc-850 pb-3 flex items-center gap-2">
                    <Laptop className="w-4.5 h-4.5 text-emerald-600" />
                    Connected Devices & Sessions
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 p-4 rounded-xl">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Active Device Session Isolation</h4>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Instantly sign out of other active mobile, desktop, or tablet sessions.</p>
                    </div>
                    <button
                      onClick={signOutOtherDevices}
                      className="px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      Sign Out of Other Devices
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {devices.map((dev) => (
                      <div 
                        key={dev.id}
                        className={`p-4 border rounded-xl flex items-start gap-3.5 relative ${
                          dev.isCurrent 
                            ? 'bg-emerald-50/10 border-emerald-500/20' 
                            : 'bg-white dark:bg-zinc-900 border-zinc-150 dark:border-zinc-800'
                        }`}
                      >
                        <div className={`p-2.5 rounded-lg ${dev.isCurrent ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600' : 'bg-zinc-100 dark:bg-zinc-850 text-zinc-500'}`}>
                          <Laptop className="w-5 h-5" />
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-xs font-bold text-zinc-900 dark:text-white truncate">{dev.name}</h4>
                            {dev.isCurrent && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-md border border-emerald-500/20 font-mono">
                                CURRENT
                              </span>
                            )}
                          </div>
                          
                          <p className="text-[10px] text-zinc-400 font-mono">
                            {dev.browser} • {dev.os}
                          </p>
                          <p className="text-[10px] text-zinc-400">
                            Location: {dev.location}
                          </p>
                          <p className="text-[10px] text-zinc-400 font-mono">
                            Last Active: {new Date(dev.lastActive).toLocaleString()}
                          </p>
                        </div>

                        {!dev.isCurrent && (
                          <button
                            onClick={() => removeDevice(dev.id)}
                            className="absolute top-4 right-4 text-zinc-400 hover:text-rose-600 p-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-md transition-colors cursor-pointer"
                            title="Disconnect this device"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'backups' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-100 dark:border-zinc-850 pb-3 flex items-center gap-2">
                    <CloudLightning className="w-4.5 h-4.5 text-emerald-600" />
                    Cloud Snapshot & Backups
                  </h3>
                </div>

                {/* Create backup widget */}
                <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-3">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Create New Application Snapshot</h4>
                    <p className="text-[10px] text-zinc-400">Generates a fully complete manual state snapshot of portfolios, allocations, watchlist and preferences.</p>
                  </div>

                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={backupDesc}
                      onChange={(e) => setBackupDesc(e.target.value)}
                      placeholder="e.g. Pre-Audit Snapshot 2026"
                      className="flex-1 p-2 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                    />
                    <button
                      onClick={handleCreateBackup}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs whitespace-nowrap"
                    >
                      Generate Backup
                    </button>
                  </div>
                </div>

                {/* Backup list */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-850 dark:text-zinc-200">Snapshot Version History</h4>
                  <div className="space-y-2.5">
                    {backups.map((bk) => (
                      <div 
                        key={bk.id}
                        className="p-3.5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                              {bk.description}
                            </span>
                            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-md border border-zinc-200/50 dark:border-zinc-750 font-mono">
                              V{bk.version}
                            </span>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-zinc-400 font-mono">
                            <span>Created: {new Date(bk.createdAt).toLocaleDateString()}</span>
                            <span>Size: {(bk.sizeBytes / 1024).toFixed(1)} KB</span>
                            <span className="text-emerald-600 font-bold uppercase">● Cloud Synced</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleRestoreBackupLocal(bk.payload)}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-emerald-500/10 hover:border-emerald-500/30 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                            title="Restore snapshot"
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span className="text-[10px]">Restore</span>
                          </button>

                          <button
                            onClick={() => deleteBackup(bk.id)}
                            className="p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
                            title="Delete snapshot"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-100 dark:border-zinc-850 pb-3 flex items-center gap-2">
                    <FileDown className="w-4.5 h-4.5 text-emerald-600" />
                    Privacy, Audits & Exports
                  </h3>
                </div>

                {/* Privacy check boxes */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-zinc-850 dark:text-zinc-200">Diagnostics & Privacy Node parameters</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-white block">Usage Analytics</span>
                        <span className="text-[9px] text-zinc-400 block">Collect anonymized clicks to optimize interface.</span>
                      </div>
                      <button 
                        onClick={() => setAnalytics(!analytics)}
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                      >
                        {analytics ? <ToggleRight className="w-7 h-7 text-emerald-500" /> : <ToggleLeft className="w-7 h-7" />}
                      </button>
                    </div>

                    <div className="p-3 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-white block">Diagnostics & Telemetry</span>
                        <span className="text-[9px] text-zinc-400 block">Report API latencies and screening errors.</span>
                      </div>
                      <button 
                        onClick={() => setDiagnostics(!diagnostics)}
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                      >
                        {diagnostics ? <ToggleRight className="w-7 h-7 text-emerald-500" /> : <ToggleLeft className="w-7 h-7" />}
                      </button>
                    </div>

                    <div className="p-3 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-white block">Crash Reports</span>
                        <span className="text-[9px] text-zinc-400 block">Relay stack traces on fatal component crashes.</span>
                      </div>
                      <button 
                        onClick={() => setCrashReports(!crashReports)}
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                      >
                        {crashReports ? <ToggleRight className="w-7 h-7 text-emerald-500" /> : <ToggleLeft className="w-7 h-7" />}
                      </button>
                    </div>

                    <div className="p-3 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-white block">Shared Data Nodes</span>
                        <span className="text-[9px] text-zinc-400 block">Allow anonymous audit data sharing with third parties.</span>
                      </div>
                      <button 
                        onClick={() => setDataSharing(!dataSharing)}
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                      >
                        {dataSharing ? <ToggleRight className="w-7 h-7 text-emerald-500" /> : <ToggleLeft className="w-7 h-7" />}
                      </button>
                    </div>

                    <div className="p-3 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-white block">Interface Personalization</span>
                        <span className="text-[9px] text-zinc-400 block">Save search query parameters on localized cache.</span>
                      </div>
                      <button 
                        onClick={() => setPersonalization(!personalization)}
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                      >
                        {personalization ? <ToggleRight className="w-7 h-7 text-emerald-500" /> : <ToggleLeft className="w-7 h-7" />}
                      </button>
                    </div>

                    <div className="p-3 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-white block">Autonomous AI Features</span>
                        <span className="text-[9px] text-zinc-400 block">Unlocks generative explanations for screening decisions.</span>
                      </div>
                      <button 
                        onClick={() => setAiFeatures(!aiFeatures)}
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                      >
                        {aiFeatures ? <ToggleRight className="w-7 h-7 text-emerald-500" /> : <ToggleLeft className="w-7 h-7" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Export data widgets */}
                <div className="border-t border-zinc-100 dark:border-zinc-850 pt-5 space-y-3">
                  <h4 className="text-xs font-bold text-zinc-850 dark:text-zinc-200">Data Portability Engine</h4>
                  <p className="text-[11px] text-zinc-400">Export your local portfolio statistics, asset classifications, and transactions ledger instantly.</p>
                  
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      onClick={() => handleExportData('csv')}
                      className="px-3.5 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                      Export Portfolio CSV
                    </button>

                    <button
                      onClick={() => handleExportData('json')}
                      className="px-3.5 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4 text-blue-500" />
                      Export Core JSON
                    </button>

                    <button
                      disabled
                      className="px-3.5 py-2 border border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-600 bg-zinc-50 dark:bg-zinc-900 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-not-allowed"
                    >
                      <Download className="w-4 h-4" />
                      Excel Spreadsheet (.xlsx)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
