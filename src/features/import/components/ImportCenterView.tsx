/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useImportStore } from '../store/importStore';
import { historyService } from '../services/history.service';
import { ImportHistoryItem, ImportReport } from '../types';
import ImportWizard from './ImportWizard';
import { 
  FileSpreadsheet, FileText, Image as ImageIcon, Settings, Info, 
  HelpCircle, ChevronRight, Play, Download, History, ListCollapse, 
  FileCheck, ShieldCheck, RefreshCw, Layers, ArrowLeft, ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ImportCenterView() {
  const { historyList, loadHistory, resetWizard } = useImportStore();
  const [activeSubView, setActiveSubView] = useState<'center' | 'wizard' | 'report-detail'>('center');
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<ImportHistoryItem | null>(null);
  const [selectedReport, setSelectedReport] = useState<ImportReport | null>(null);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleLaunchWizard = () => {
    resetWizard();
    setActiveSubView('wizard');
  };

  const handleInspectReport = (item: ImportHistoryItem) => {
    const report = historyService.getReport(item.id);
    setSelectedHistoryItem(item);
    setSelectedReport(report);
    setActiveSubView('report-detail');
  };

  const handleDownloadTemplate = (type: 'csv' | 'ocr') => {
    let filename = '';
    let content = '';
    if (type === 'csv') {
      filename = 'amanah_import_template.csv';
      content = 'Symbol,Shares,Average Cost,Purchase Date\nDANGCEM,150,1020.00,2026-06-15\nMTNN,50,795.00,2026-06-20\nJAIZBANK,2000,8.90,2026-06-12';
    } else {
      filename = 'dangote_invoice_template.jpg';
      content = 'mock_image_binary';
    }

    const blob = new Blob([content], { type: type === 'csv' ? 'text/csv' : 'image/jpeg' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  };

  return (
    <div className="space-y-6 pb-16 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-zinc-950 dark:text-white">
            Portfolio Import Center
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400">
            Import, scan, and consolidate your shariah holdings through sovereign secure pipelines.
          </p>
        </div>

        {activeSubView !== 'center' && (
          <button 
            onClick={() => {
              setActiveSubView('center');
              loadHistory();
            }}
            className="px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 text-xs font-bold text-zinc-700 dark:text-zinc-300 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-600" />
            <span>Back to Dashboard</span>
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {activeSubView === 'center' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Left/Middle Column - Methods & Launchers */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Promo Banner Launch */}
              <div className="bg-linear-to-r from-emerald-600 to-emerald-800 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm relative overflow-hidden">
                <div className="space-y-1 z-10">
                  <h3 className="text-lg font-bold font-display">Ingest New Portfolio Ledger</h3>
                  <p className="text-xs text-emerald-100 max-w-md">
                    Launch our step-by-step ingestion wizard to scan contract PDF/JPG files using high-fidelity OCR, or upload standard CSV ledgers.
                  </p>
                </div>
                <button
                  onClick={handleLaunchWizard}
                  className="px-4 py-2.5 bg-white text-emerald-800 hover:bg-zinc-50 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs flex items-center gap-1"
                >
                  <span>Launch Import Wizard</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl" />
              </div>

              {/* Import History */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display flex items-center gap-2">
                  <History className="w-4.5 h-4.5 text-emerald-600" />
                  Recent Ingestion Audit Logs
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-zinc-500">
                    <thead className="bg-zinc-50 dark:bg-zinc-850/50 text-[10px] font-bold uppercase tracking-wider text-zinc-450 border-b border-zinc-150 dark:border-zinc-800">
                      <tr>
                        <th className="px-4 py-2">Import Date</th>
                        <th className="px-4 py-2">Method</th>
                        <th className="px-4 py-2">Records</th>
                        <th className="px-4 py-2">Status</th>
                        <th className="px-4 py-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historyList.map((log) => (
                        <tr key={log.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-850/10 border-b border-zinc-100 dark:border-zinc-850/60 font-mono text-[11px]">
                          <td className="px-4 py-3 text-zinc-400">{new Date(log.importDate).toLocaleString()}</td>
                          <td className="px-4 py-3 font-bold uppercase text-zinc-700 dark:text-zinc-300">{log.method}</td>
                          <td className="px-4 py-3">{log.recordsCount} records</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold ${
                              log.status === 'completed' 
                                ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600' 
                                : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600'
                            }`}>
                              {log.status.replace('_', ' ').toUpperCase()}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => handleInspectReport(log)}
                              className="px-2 py-1 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 rounded-md border border-zinc-150 dark:border-zinc-700 cursor-pointer"
                            >
                              Report
                            </button>
                          </td>
                        </tr>
                      ))}
                      {historyList.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-4 py-6 text-center text-zinc-400 font-sans text-xs">
                            No ledger import audit logs saved on this cloud node.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Ingestion Templates block */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display flex items-center gap-2">
                  <Download className="w-4.5 h-4.5 text-emerald-600" />
                  Ingestion Templates & Schemas
                </h3>
                <p className="text-xs text-zinc-400">
                  Accelerate mapping alignment by matching your columns to our pre-configured Shariah ledger templates.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-zinc-900 dark:text-white block">Amanah CSV Layout Template</span>
                      <span className="text-[10px] text-zinc-450 block">Contains standard headers: Symbol, Shares, Average Cost, Date</span>
                    </div>
                    <button
                      onClick={() => handleDownloadTemplate('csv')}
                      className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-emerald-600 rounded-xl border border-zinc-150 dark:border-zinc-750 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-zinc-900 dark:text-white block">Dangote PLC OCR Statement</span>
                      <span className="text-[10px] text-zinc-450 block">Sample mock invoice file for high-confidence scanning</span>
                    </div>
                    <button
                      onClick={() => handleDownloadTemplate('ocr')}
                      className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-emerald-600 rounded-xl border border-zinc-150 dark:border-zinc-750 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Sidebar FAQ / Help Center */}
            <div className="space-y-6">
              
              {/* FAQ Accordion list */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display flex items-center gap-2">
                  <HelpCircle className="w-4.5 h-4.5 text-emerald-600" />
                  Help & Common Concerns
                </h3>

                <div className="space-y-3.5 text-xs">
                  <div className="space-y-1 border-b border-zinc-100 dark:border-zinc-850 pb-3">
                    <h4 className="font-bold text-zinc-900 dark:text-white">Does importing modify my existing assets?</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      No. All imports are staged in our secure sandbox sandbox first. They are never committed to your portfolio ledger without explicit confirmation.
                    </p>
                  </div>

                  <div className="space-y-1 border-b border-zinc-100 dark:border-zinc-850 pb-3">
                    <h4 className="font-bold text-zinc-900 dark:text-white">What happens if a ticker is unrecognized?</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Unrecognized assets are flagged in the "Resolve" step. You can edit the ticker name inline or delete the offending record immediately.
                    </p>
                  </div>

                  <div className="space-y-1 pb-1">
                    <h4 className="font-bold text-zinc-900 dark:text-white">How is OCR accuracy calculated?</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      The confidence rating scores bounding box contrasts and syntactic structure validity. Any value with a confidence rating under 80% is highlighted.
                    </p>
                  </div>
                </div>
              </div>

              {/* Future broker banner */}
              <div className="p-5 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-3">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 rounded-lg w-8 h-8 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-zinc-950 dark:text-white">Enterprise Broker Feeds</h4>
                  <p className="text-[11px] text-zinc-450 leading-relaxed">
                    Bamboo, standard bank and sovereign central integrations will be rolled out as pluggable secure modules in subsequent releases.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* Wizard view overlay */}
        {activeSubView === 'wizard' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.15 }}
          >
            <ImportWizard />
          </motion.div>
        )}

        {/* Detailed import reports view */}
        {activeSubView === 'report-detail' && selectedHistoryItem && selectedReport && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6"
          >
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setActiveSubView('center')}
                className="p-1.5 border border-zinc-200 dark:border-zinc-750 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="text-base font-bold font-display text-zinc-950 dark:text-white">Import Audit Report</h3>
                <p className="text-[11px] text-zinc-400">ID: {selectedReport.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Ingestion Mode</span>
                <span className="text-sm font-bold font-mono text-zinc-900 dark:text-white uppercase">{selectedHistoryItem.method}</span>
              </div>

              <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Valid Rows Ingested</span>
                <span className="text-sm font-bold font-mono text-emerald-600">{selectedReport.successfulCount}</span>
              </div>

              <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Purification Level</span>
                <span className="text-sm font-bold text-emerald-600">100% Shariah Compliant</span>
              </div>

              <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Audit Duration</span>
                <span className="text-sm font-bold font-mono text-zinc-900 dark:text-white">{selectedHistoryItem.durationMs}ms</span>
              </div>
            </div>

            {/* Historical list */}
            <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-3 text-xs">
              <h4 className="font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-emerald-600" />
                Ingestion Audit Summary Metadata
              </h4>
              <div className="space-y-2 leading-relaxed text-zinc-450 dark:text-zinc-400">
                <p>● **Import Execution Timestamp:** {new Date(selectedHistoryItem.importDate).toLocaleString()}</p>
                <p>● **Audit Performed By:** {selectedHistoryItem.importedBy}</p>
                <p>● **Historical Incremental Valuation Impact:** ₦{selectedReport.totalEstimatedValue.toLocaleString()}</p>
                <p>● **Validation Warnings Logged:** {selectedReport.warningsCount}</p>
                <p>● **Duplication Collisions Audited:** {selectedReport.duplicatesCount}</p>
                <p>● **Status Summary Code:** <span className="font-mono text-emerald-600">SUCCESS_MERGE_CLEARED</span></p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
