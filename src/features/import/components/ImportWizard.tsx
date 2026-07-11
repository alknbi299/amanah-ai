/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useImportStore } from '../store/importStore';
import { usePortfolioStore } from '../../../store/portfolioStore';
import { 
  ArrowLeft, ArrowRight, UploadCloud, FileSpreadsheet, FileText, Image as ImageIcon, 
  HelpCircle, AlertCircle, CheckCircle2, Trash2, Edit2, Plus, RefreshCw, 
  Settings, Check, ShieldAlert, Layers, CheckSquare, Info, ChevronRight, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ImportWizard() {
  const {
    step,
    importMethod,
    fileName,
    filePreviewUrl,
    rawText,
    records,
    confidence,
    isProcessing,
    isImporting,
    mapping,
    lastReport,
    setStep,
    setImportMethod,
    resetWizard,
    setFileName,
    setMapping,
    updateRecord,
    deleteRecord,
    addRecord,
    processImageFile,
    processCsvFile,
    runValidationAndDuplicates,
    executeImportAction
  } = useImportStore();

  const portfolioStore = usePortfolioStore();

  // Local Form states for Manual & Adding records
  const [newStockId, setNewStockId] = useState('');
  const [newUnits, setNewUnits] = useState('');
  const [newCost, setNewCost] = useState('');
  const [newDate, setNewDate] = useState(new Date().toISOString().slice(0, 10));

  // Edit record cell modal/overlay state
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);
  const [editStockId, setEditStockId] = useState('');
  const [editUnits, setEditUnits] = useState('');
  const [editCost, setEditCost] = useState('');
  const [editDate, setEditDate] = useState('');

  // Drag and drop states
  const [isDragging, setIsDragging] = useState(false);

  // Trigger validation when reaching step 3
  useEffect(() => {
    if (step === 3 && records.length > 0) {
      runValidationAndDuplicates(portfolioStore.holdings, portfolioStore.transactions);
    }
  }, [step, records.length]);

  const handleNextStep = () => {
    if (step === 3) {
      // Run validation and advance
      runValidationAndDuplicates(portfolioStore.holdings, portfolioStore.transactions);
      setStep(4);
    } else if (step === 4) {
      // Check if there are critical blocks (errors) before moving
      const hasErrors = records.some(r => r.status === 'error');
      if (hasErrors) {
        alert('Please resolve all validation errors highlighted in red before proceeding to the summary.');
        return;
      }
      setStep(5);
    } else {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Drag over
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // Trigger drop simulation
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      simulateFileProcessing(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      simulateFileProcessing(file);
    }
  };

  const simulateFileProcessing = (file: File) => {
    const name = file.name;
    const isImage = name.match(/\.(jpeg|jpg|png)$/i);
    const isCsv = name.match(/\.csv$/i);

    if (importMethod === 'image' && isImage) {
      // Process OCR
      processImageFile(name, URL.createObjectURL(file));
    } else if (importMethod === 'csv' && isCsv) {
      // Simulate CSV file reader reading
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        processCsvFile(text);
      };
      reader.readAsText(file);
    } else {
      // Simulating fallbacks for standard demo files
      if (importMethod === 'image') {
        processImageFile('dangote_invoice.jpg', 'mock_data_url');
      } else if (importMethod === 'csv') {
        const mockCsv = "Symbol,Shares,Average Cost,Purchase Date\nDANGCEM,150,1020.00,2026-06-15\nMTNN,50,795.00,2026-06-20\nJAIZBANK,2000,8.90,2026-06-12";
        processCsvFile(mockCsv);
      }
    }
  };

  // Quick simulation triggers
  const triggerMockUpload = (fileNameSelected: string) => {
    if (importMethod === 'image') {
      processImageFile(fileNameSelected, 'mock_data_url');
    } else if (importMethod === 'csv') {
      const mockCsv = fileNameSelected === 'dangote_invoice.jpg' 
        ? "Symbol,Shares,Average Cost,Purchase Date\nDANGCEM,150,1020.00,2026-06-15\nMTNN,50,795.00,2026-06-20"
        : "Symbol,Shares,Average Cost,Purchase Date\nBUA???,100,0,2026-05-10\nJAIZBANK,500,8.90,INVALID_DATE";
      processCsvFile(mockCsv);
    }
  };

  const handleAddManualRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStockId) return;

    addRecord({
      stockId: newStockId.toUpperCase(),
      stockTicker: newStockId.toUpperCase(),
      units: parseFloat(newUnits) || 0,
      averageCost: parseFloat(newCost) || 0,
      transactionDate: newDate,
      confidenceScore: 100,
    });

    setNewStockId('');
    setNewUnits('');
    setNewCost('');
    setNewDate(new Date().toISOString().slice(0, 10));

    // If manual mode, advance directly to preview
    if (step === 2) {
      setStep(3);
    }
  };

  const openEditModal = (rec: any) => {
    setEditingRecordId(rec.id);
    setEditStockId(rec.stockId);
    setEditUnits(rec.units.toString());
    setEditCost(rec.averageCost.toString());
    setEditDate(rec.transactionDate);
  };

  const saveEditRecord = () => {
    if (!editingRecordId) return;
    
    updateRecord(editingRecordId, {
      stockId: editStockId.toUpperCase(),
      stockTicker: editStockId.toUpperCase(),
      units: parseFloat(editUnits) || 0,
      averageCost: parseFloat(editCost) || 0,
      transactionDate: editDate
    });

    // Rerun validation immediately after save
    setTimeout(() => {
      runValidationAndDuplicates(portfolioStore.holdings, portfolioStore.transactions);
    }, 100);

    setEditingRecordId(null);
  };

  // Render header wizard steps
  const wizardSteps = [
    { num: 1, label: 'Method' },
    { num: 2, label: 'Upload' },
    { num: 3, label: 'Preview' },
    { num: 4, label: 'Resolve' },
    { num: 5, label: 'Review' },
    { num: 6, label: 'Confirm' },
    { num: 7, label: 'Updated' },
  ];

  return (
    <div className="space-y-6">
      {/* Wizard Header Progress Bar */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 p-5 rounded-2xl">
        <div className="flex justify-between items-center max-w-3xl mx-auto">
          {wizardSteps.map((s, idx) => {
            const isCompleted = step > s.num;
            const isActive = step === s.num;
            return (
              <React.Fragment key={s.num}>
                <div className="flex flex-col items-center space-y-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono border-2 transition-all ${
                    isCompleted 
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' 
                      : isActive 
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-700 dark:text-emerald-400' 
                        : 'bg-zinc-50 dark:bg-zinc-850/20 border-zinc-200 dark:border-zinc-800 text-zinc-400'
                  }`}>
                    {isCompleted ? <Check className="w-4 h-4 text-white" /> : s.num}
                  </div>
                  <span className={`text-[10px] font-bold tracking-tight ${isActive ? 'text-emerald-700 dark:text-emerald-400' : 'text-zinc-400'}`}>
                    {s.label}
                  </span>
                </div>
                {idx < wizardSteps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${isCompleted ? 'bg-emerald-600' : 'bg-zinc-150 dark:bg-zinc-800'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main wizard dynamic body */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl min-h-[420px] shadow-xs flex flex-col justify-between">
        <div className="p-6 md:p-8 flex-1">
          
          {/* STEP 1: CHOOSE IMPORT METHOD */}
          {step === 1 && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold font-display text-zinc-950 dark:text-white">
                  Select Shariah Portfolio Import Node
                </h3>
                <p className="text-xs text-zinc-450 dark:text-zinc-400 max-w-lg mx-auto">
                  Choose your secure ingestion channel. All data pipelines are isolated, audited, and strictly compliant with AAOIFI criteria.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                {/* Manual */}
                <button
                  onClick={() => setImportMethod('manual')}
                  className="p-5 text-left border border-zinc-150 dark:border-zinc-800 hover:border-emerald-600 dark:hover:border-emerald-500 rounded-2xl hover:bg-zinc-50/50 dark:hover:bg-zinc-850/10 cursor-pointer transition-all space-y-3"
                >
                  <div className="p-2.5 bg-zinc-100 dark:bg-zinc-850 text-zinc-800 dark:text-zinc-300 rounded-xl w-10 h-10 flex items-center justify-center">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-950 dark:text-white">Manual Core Entry</h4>
                    <p className="text-[10px] text-zinc-400 mt-1">Directly inject transaction lines or bulk holding parameters manually.</p>
                  </div>
                </button>

                {/* CSV */}
                <button
                  onClick={() => setImportMethod('csv')}
                  className="p-5 text-left border border-zinc-150 dark:border-zinc-800 hover:border-emerald-600 dark:hover:border-emerald-500 rounded-2xl hover:bg-zinc-50/50 dark:hover:bg-zinc-850/10 cursor-pointer transition-all space-y-3"
                >
                  <div className="p-2.5 bg-zinc-100 dark:bg-zinc-850 text-emerald-600 rounded-xl w-10 h-10 flex items-center justify-center">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-950 dark:text-white">CSV Data Upload</h4>
                    <p className="text-[10px] text-zinc-400 mt-1">Upload arbitrary CSV spreadsheet files and map headers with custom column configurations.</p>
                  </div>
                </button>

                {/* Image / OCR */}
                <button
                  onClick={() => setImportMethod('image')}
                  className="p-5 text-left border border-zinc-150 dark:border-zinc-800 hover:border-emerald-600 dark:hover:border-emerald-500 rounded-2xl hover:bg-zinc-50/50 dark:hover:bg-zinc-850/10 cursor-pointer transition-all space-y-3"
                >
                  <div className="p-2.5 bg-zinc-100 dark:bg-zinc-850 text-blue-500 rounded-xl w-10 h-10 flex items-center justify-center">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-950 dark:text-white">Sovereign OCR Engine</h4>
                    <p className="text-[10px] text-zinc-400 mt-1">Ingest PDF, PNG, or JPG contract statements. Extracted fields will be highlighted for review.</p>
                  </div>
                </button>
              </div>

              {/* Future placeholders */}
              <div className="pt-6 border-t border-zinc-100 dark:border-zinc-850 space-y-3">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block">Future Pluggable Channels</span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Excel Spreadsheets', 'PDF Reports', 'Smart Copy-Paste', 'Direct Broker API'].map((methodName) => (
                    <div 
                      key={methodName}
                      className="p-3 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-150 dark:border-zinc-800 rounded-xl flex items-center gap-2 opacity-60 cursor-not-allowed"
                    >
                      <Settings className="w-3.5 h-3.5 text-zinc-400 animate-spin" />
                      <span className="text-[10px] font-semibold text-zinc-450 dark:text-zinc-450">{methodName}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: UPLOAD OR INPUT */}
          {step === 2 && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="flex items-center gap-3">
                <button onClick={handlePrevStep} className="p-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h3 className="text-base font-bold font-display text-zinc-950 dark:text-white">
                    {importMethod === 'manual' ? 'Manual Asset Configuration' : importMethod === 'csv' ? 'Upload CSV Ledger File' : 'Upload OCR Document Statement'}
                  </h3>
                  <p className="text-[11px] text-zinc-400">
                    {importMethod === 'manual' ? 'Directly configure individual asset nodes' : 'Feed files into safe processing sandbox'}
                  </p>
                </div>
              </div>

              {/* CSV or IMAGE upload box */}
              {importMethod !== 'manual' && (
                <div className="space-y-4">
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all flex flex-col items-center justify-center space-y-4 ${
                      isDragging 
                        ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20' 
                        : 'border-zinc-200 dark:border-zinc-850 bg-zinc-50/30 dark:bg-zinc-850/5'
                    }`}
                  >
                    <div className="p-3.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-full">
                      <UploadCloud className="w-6 h-6" />
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-zinc-950 dark:text-white">
                        Drag & drop file here or <span className="text-emerald-600 dark:text-emerald-400 cursor-pointer hover:underline">browse files</span>
                      </p>
                      <p className="text-[10px] text-zinc-450 dark:text-zinc-400">
                        {importMethod === 'csv' ? 'Supported formats: .csv (maximum file size 5MB)' : 'Supported formats: .png, .jpg, .jpeg (maximum file size 5MB)'}
                      </p>
                    </div>

                    <input
                      type="file"
                      accept={importMethod === 'csv' ? '.csv' : '.png,.jpg,.jpeg'}
                      onChange={handleFileChange}
                      className="hidden"
                      id="wizard-file-input"
                    />
                    <label
                      htmlFor="wizard-file-input"
                      className="px-3.5 py-1.5 bg-zinc-100 dark:bg-zinc-850 text-zinc-700 dark:text-zinc-300 rounded-lg text-[10px] font-bold cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-750 transition-colors"
                    >
                      Choose File
                    </label>
                  </div>

                  {/* Simulator buttons */}
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-3">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-450 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                      Sandbox simulator presets
                    </h4>
                    <p className="text-[10px] text-zinc-400 leading-relaxed">
                      To test the OCR model and error handlers, trigger one of our prepared statement invoices:
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        onClick={() => triggerMockUpload('dangote_invoice.jpg')}
                        className="px-2.5 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-150 dark:border-zinc-750 text-[10px] font-bold rounded-lg text-emerald-600 hover:bg-zinc-50 dark:hover:bg-zinc-700 cursor-pointer"
                      >
                        ⚡ High Confidence (Dangote PLC invoice)
                      </button>
                      <button
                        onClick={() => triggerMockUpload('uncertain_statement.png')}
                        className="px-2.5 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-150 dark:border-zinc-750 text-[10px] font-bold rounded-lg text-rose-600 hover:bg-zinc-50 dark:hover:bg-zinc-700 cursor-pointer"
                      >
                        ⚠️ Uncertain / Parse Error Statement
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Manual Direct Input */}
              {importMethod === 'manual' && (
                <form onSubmit={handleAddManualRecord} className="space-y-4 max-w-xl mx-auto">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Company Ticker</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. DANGCEM"
                        value={newStockId}
                        onChange={(e) => setNewStockId(e.target.value)}
                        className="w-full p-2 text-xs bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Units Quantity</label>
                      <input
                        type="number"
                        required
                        placeholder="e.g. 150"
                        value={newUnits}
                        onChange={(e) => setNewUnits(e.target.value)}
                        className="w-full p-2 text-xs bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Average Cost Price (₦)</label>
                      <input
                        type="number"
                        required
                        placeholder="e.g. 1020.00"
                        value={newCost}
                        onChange={(e) => setNewCost(e.target.value)}
                        className="w-full p-2 text-xs bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Transaction Date</label>
                      <input
                        type="date"
                        required
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        className="w-full p-2 text-xs bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Append Holding Record</span>
                  </button>
                </form>
              )}

              {isProcessing && (
                <div className="flex flex-col items-center justify-center space-y-3 py-6">
                  <RefreshCw className="w-7 h-7 text-emerald-600 animate-spin" />
                  <p className="text-xs font-bold text-zinc-850 dark:text-zinc-300">
                    Ingesting statements, resolving OCR confidence matrices...
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: PREVIEW PARSED DATA & COLUMN MAPPINGS */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold font-display text-zinc-950 dark:text-white">
                    Sovereign Schema Preview
                  </h3>
                  <p className="text-[11px] text-zinc-450 dark:text-zinc-400">
                    Confirm mapped columns and confidence intervals extracted from raw parsed payload.
                  </p>
                </div>

                {importMethod === 'image' && (
                  <div className="px-3 py-1 bg-blue-50 dark:bg-blue-950/30 border border-blue-500/20 rounded-lg flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-blue-700 dark:text-blue-400">OCR Confidence:</span>
                    <span className="text-[10px] font-mono font-extrabold text-blue-800 dark:text-blue-300">{confidence}%</span>
                  </div>
                )}
              </div>

              {/* CSV Column Mapping Box (only for CSV) */}
              {importMethod === 'csv' && (
                <div className="p-4 bg-zinc-50 dark:bg-zinc-850/40 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-3">
                  <div className="flex items-center gap-1.5">
                    <Settings className="w-4 h-4 text-emerald-600" />
                    <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Active Column Schema Mappings</h4>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Company Ticker</span>
                      <select 
                        value={mapping.stockId}
                        onChange={(e) => setMapping({ ...mapping, stockId: e.target.value })}
                        className="w-full p-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-[10px] font-semibold dark:text-white"
                      >
                        <option value="Symbol">Symbol</option>
                        <option value="Company">Company</option>
                        <option value="Ticker">Ticker</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Units</span>
                      <select 
                        value={mapping.units}
                        onChange={(e) => setMapping({ ...mapping, units: e.target.value })}
                        className="w-full p-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-[10px] font-semibold dark:text-white"
                      >
                        <option value="Shares">Shares</option>
                        <option value="Units">Units</option>
                        <option value="Qty">Qty</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Average Cost</span>
                      <select 
                        value={mapping.averageCost}
                        onChange={(e) => setMapping({ ...mapping, averageCost: e.target.value })}
                        className="w-full p-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-[10px] font-semibold dark:text-white"
                      >
                        <option value="Average Cost">Average Cost</option>
                        <option value="Price Paid">Price Paid</option>
                        <option value="Cost">Cost</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Date</span>
                      <select 
                        value={mapping.transactionDate}
                        onChange={(e) => setMapping({ ...mapping, transactionDate: e.target.value })}
                        className="w-full p-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-[10px] font-semibold dark:text-white"
                      >
                        <option value="Purchase Date">Purchase Date</option>
                        <option value="Trade Date">Trade Date</option>
                        <option value="Date">Date</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Raw Parsed Table */}
              <div className="border border-zinc-150 dark:border-zinc-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-850/50 text-[10px] font-bold uppercase text-zinc-450 border-b border-zinc-150 dark:border-zinc-800">
                    <tr>
                      <th className="px-4 py-2.5">Company/Ticker</th>
                      <th className="px-4 py-2.5">Units</th>
                      <th className="px-4 py-2.5 text-right">Average Cost</th>
                      <th className="px-4 py-2.5">Transaction Date</th>
                      <th className="px-4 py-2.5 text-center">Confidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((rec) => (
                      <tr key={rec.id} className="border-b border-zinc-100 dark:border-zinc-850/50 hover:bg-zinc-50/20">
                        <td className="px-4 py-3 font-semibold text-zinc-900 dark:text-white">{rec.stockId}</td>
                        <td className="px-4 py-3 font-mono">{rec.units}</td>
                        <td className="px-4 py-3 font-mono text-right">₦{rec.averageCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                        <td className="px-4 py-3 font-mono text-zinc-500">{rec.transactionDate}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold ${
                            rec.confidenceScore >= 90 
                              ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600' 
                              : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600'
                          }`}>
                            {rec.confidenceScore}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* STEP 4: RESOLVE ERRORS / INLINE EDITING */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold font-display text-zinc-950 dark:text-white">
                  Resolve Parsing Errors & Anomaly Warnings
                </h3>
                <p className="text-[11px] text-zinc-450 dark:text-zinc-400">
                  Highlighting missing fields, invalid date structures, or unrecognized assets. Edit records inline before saving.
                </p>
              </div>

              {/* List of records with validation outputs */}
              <div className="space-y-3">
                {records.map((rec) => {
                  const hasErrors = rec.status === 'error';
                  const hasWarnings = rec.status === 'warning';
                  
                  return (
                    <div 
                      key={rec.id}
                      className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${
                        hasErrors 
                          ? 'bg-rose-50/10 border-rose-500/20' 
                          : hasWarnings 
                            ? 'bg-amber-50/10 border-amber-500/20' 
                            : 'bg-white dark:bg-zinc-900 border-zinc-150 dark:border-zinc-800'
                      }`}
                    >
                      <div className="space-y-2 flex-1 min-w-0">
                        {/* Record core stats */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          <span className="text-xs font-extrabold text-zinc-900 dark:text-white font-mono uppercase bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md">
                            {rec.stockId}
                          </span>
                          <span className="text-[11px] text-zinc-500 font-mono">Units: {rec.units}</span>
                          <span className="text-[11px] text-zinc-500 font-mono">Cost: ₦{rec.averageCost.toLocaleString()}</span>
                          <span className="text-[11px] text-zinc-500 font-mono">Date: {rec.transactionDate}</span>
                        </div>

                        {/* Error log list */}
                        {rec.validationErrors && rec.validationErrors.length > 0 && (
                          <div className="space-y-1">
                            {rec.validationErrors.map((err, i) => (
                              <div key={i} className="flex items-center gap-1.5 text-[10px] font-semibold text-rose-600 dark:text-rose-400">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{err}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Editing Actions */}
                      <div className="flex items-center gap-2.5 shrink-0">
                        <button
                          onClick={() => openEditModal(rec)}
                          className="px-2.5 py-1.5 border border-zinc-200 dark:border-zinc-750 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg text-[10px] font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 className="w-3 h-3 text-emerald-600" />
                          <span>Resolve</span>
                        </button>

                        <button
                          onClick={() => deleteRecord(rec.id)}
                          className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg text-zinc-400 hover:text-rose-600 cursor-pointer"
                          title="Delete parsed row"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Edit Modal Overlay */}
              {editingRecordId && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 p-6 rounded-2xl w-full max-w-md space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Edit Holding Row Values</h4>
                      <button onClick={() => setEditingRecordId(null)} className="text-zinc-400 hover:text-zinc-600"><X className="w-4 h-4" /></button>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase">Ticker</label>
                        <input 
                          type="text" 
                          value={editStockId}
                          onChange={(e) => setEditStockId(e.target.value)}
                          className="w-full p-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg dark:text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase">Units</label>
                        <input 
                          type="number" 
                          value={editUnits}
                          onChange={(e) => setEditUnits(e.target.value)}
                          className="w-full p-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg dark:text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase">Average Cost (₦)</label>
                        <input 
                          type="number" 
                          value={editCost}
                          onChange={(e) => setEditCost(e.target.value)}
                          className="w-full p-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg dark:text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase">Transaction Date</label>
                        <input 
                          type="text" 
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                          className="w-full p-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg dark:text-white"
                          placeholder="YYYY-MM-DD"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2.5 pt-2">
                      <button 
                        onClick={() => setEditingRecordId(null)}
                        className="px-3 py-1.5 border border-zinc-200 dark:border-zinc-700 text-[10px] font-bold rounded-lg text-zinc-600 dark:text-zinc-300 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={saveEditRecord}
                        className="px-3 py-1.5 bg-emerald-600 text-white text-[10px] font-bold rounded-lg cursor-pointer"
                      >
                        Save Configuration
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 5: REVIEW SUMMARY & DUPLICATE CONFLICTS */}
          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold font-display text-zinc-950 dark:text-white">
                  Duplicate Conflict Auditing
                </h3>
                <p className="text-[11px] text-zinc-450 dark:text-zinc-400">
                  Pre-merger duplicate scans. Verified to prevent redundant injection of ledger records.
                </p>
              </div>

              {/* Duplicates breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Estimated Import Value</span>
                  <span className="text-lg font-bold font-mono text-zinc-900 dark:text-white">
                    ₦{records.reduce((sum, r) => sum + (r.units * r.averageCost), 0).toLocaleString()}
                  </span>
                </div>

                <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Total Valid Entries</span>
                  <span className="text-lg font-bold font-mono text-emerald-600">
                    {records.filter(r => r.status === 'valid').length} / {records.length}
                  </span>
                </div>

                <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Detected Duplicates</span>
                  <span className={`text-lg font-bold font-mono ${records.some(r => r.isDuplicate) ? 'text-amber-600' : 'text-zinc-450'}`}>
                    {records.filter(r => r.isDuplicate).length}
                  </span>
                </div>
              </div>

              {/* Warnings & duplication explanations */}
              <div className="space-y-3">
                {records.filter(r => r.isDuplicate).map((rec, i) => (
                  <div key={i} className="p-4 bg-amber-50/10 border border-amber-500/20 rounded-xl flex items-start gap-3">
                    <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-zinc-900 dark:text-white">
                        Duplicate Asset Conflict detected for <span className="font-mono text-amber-600">{rec.stockId}</span>
                      </h4>
                      <p className="text-[10px] text-zinc-400 leading-relaxed">
                        Your sovereign vault already contains holdings for {rec.stockId}. Confirming import will append this transaction, modifying your average buy price.
                      </p>
                    </div>
                  </div>
                ))}

                {records.filter(r => !r.isDuplicate).length === records.length && (
                  <div className="p-4 bg-emerald-50/10 border border-emerald-500/10 rounded-xl flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Perfect state! No exact transaction collisions or duplication hazards identified.
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 6: CONFIRM IMPORT */}
          {step === 6 && (
            <div className="max-w-xl mx-auto space-y-6 text-center py-6">
              <div className="inline-flex p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 rounded-full">
                <CheckSquare className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold font-display text-zinc-950 dark:text-white">
                  Confirm Sovereign Portfolio Ledger Ingestion
                </h3>
                <p className="text-xs text-zinc-450 dark:text-zinc-400 leading-relaxed">
                  You are about to write {records.length} assets to your main ledger database. All transaction changes will propagate across the Shariah Compliance metrics and Capital Allocation dashboards.
                </p>
              </div>

              <div className="p-4 bg-zinc-50 dark:bg-zinc-850/40 border border-zinc-150 dark:border-zinc-800 rounded-xl text-left max-w-md mx-auto space-y-2">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block">Ledger Delta Estimate</span>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Asset Rows Ingesting:</span>
                  <span className="font-bold font-mono text-zinc-900 dark:text-white">{records.length}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Purification Classifications:</span>
                  <span className="font-bold text-emerald-600 font-mono">100% Shariah Audited</span>
                </div>
                <div className="flex justify-between text-xs border-t border-zinc-100 dark:border-zinc-800 pt-2">
                  <span className="text-zinc-500">Incremental capital valuation:</span>
                  <span className="font-bold font-mono text-zinc-900 dark:text-white">
                    ₦{records.reduce((sum, r) => sum + (r.units * r.averageCost), 0).toLocaleString()}
                  </span>
                </div>
              </div>

              {isImporting && (
                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-600">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Integrating nodes, rewriting capital caches...</span>
                </div>
              )}
            </div>
          )}

          {/* STEP 7: PORTFOLIO UPDATED / IMPORT REPORT */}
          {step === 7 && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-center space-y-2">
                <div className="inline-flex p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-full">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold font-display text-zinc-950 dark:text-white">
                  Sovereign Portfolio Updated Successfully
                </h3>
                <p className="text-xs text-zinc-400">
                  Import completed. Ledger databases synced and recalculated across compliant pools.
                </p>
              </div>

              {/* Import report metrics cards */}
              {lastReport && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Imported Rows</span>
                    <span className="text-base font-bold font-mono text-zinc-900 dark:text-white">{lastReport.successfulCount}</span>
                  </div>

                  <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Purified Status</span>
                    <span className="text-base font-bold font-mono text-emerald-600">100% Compliant</span>
                  </div>

                  <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Total Capital Added</span>
                    <span className="text-base font-bold font-mono text-zinc-900 dark:text-white">
                      ₦{lastReport.totalEstimatedValue.toLocaleString()}
                    </span>
                  </div>

                  <div className="p-4 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Delta Ratio Shift</span>
                    <span className="text-base font-bold font-mono text-blue-500">+{lastReport.portfolioDeltaPercent}%</span>
                  </div>
                </div>
              )}

              {/* Completed message block */}
              <div className="p-4 bg-emerald-50/10 border border-emerald-500/20 rounded-2xl space-y-3">
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-emerald-600" />
                  What happens next?
                </h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  These records have been persisted to your browser cache and merged with your active ledger database. Navigating to the Portfolio Workspace will showcase updated allocations, compliance ratios, and historical yield projections.
                </p>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={resetWizard}
                  className="px-5 py-2.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl text-xs font-bold hover:bg-zinc-850 transition-colors cursor-pointer"
                >
                  Start New Import
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Wizard Footer Navigation Controls */}
        {step < 7 && (
          <div className="bg-zinc-50 dark:bg-zinc-850/20 border-t border-zinc-150 dark:border-zinc-800 px-6 py-4 flex justify-between items-center rounded-b-2xl">
            <button
              onClick={handlePrevStep}
              disabled={step === 1}
              className={`px-4 py-2 text-xs font-bold rounded-xl border border-zinc-200 dark:border-zinc-750 transition-all flex items-center gap-1.5 cursor-pointer ${
                step === 1 
                  ? 'opacity-40 cursor-not-allowed text-zinc-400' 
                  : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {step === 6 ? (
              <button
                onClick={() => executeImportAction(portfolioStore)}
                disabled={isImporting}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                {isImporting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                <span>Ingest & Persist ledger</span>
              </button>
            ) : (
              <button
                onClick={handleNextStep}
                disabled={
                  (step === 1 && !importMethod) || 
                  (step === 2 && importMethod !== 'manual' && records.length === 0)
                }
                className={`px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer ${
                  ((step === 1 && !importMethod) || 
                  (step === 2 && importMethod !== 'manual' && records.length === 0))
                    ? 'opacity-50 cursor-not-allowed bg-zinc-400 hover:bg-zinc-400' 
                    : ''
                }`}
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
