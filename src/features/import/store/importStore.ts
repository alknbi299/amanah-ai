/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { ImportMethod, ImportRecord, CsvColumnMapping, ImportReport, ImportHistoryItem } from '../types';
import { ocrService } from '../services/ocr.service';
import { csvService } from '../services/csv.service';
import { validationService } from '../services/validation.service';
import { duplicateService } from '../services/duplicate.service';
import { importService } from '../services/import.service';
import { historyService } from '../services/history.service';

interface ImportState {
  step: number; // 1 to 7
  importMethod: ImportMethod | null;
  fileName: string | null;
  filePreviewUrl: string | null;
  rawText: string;
  records: ImportRecord[];
  confidence: number;
  isProcessing: boolean;
  isImporting: boolean;
  mapping: CsvColumnMapping;
  activeHistoryId: string | null;
  lastReport: ImportReport | null;
  historyList: ImportHistoryItem[];

  // Actions
  setStep: (step: number) => void;
  setImportMethod: (method: ImportMethod) => void;
  resetWizard: () => void;
  setFileName: (name: string | null, url: string | null) => void;
  setMapping: (mapping: CsvColumnMapping) => void;
  updateRecord: (id: string, updates: Partial<ImportRecord>) => void;
  deleteRecord: (id: string) => void;
  addRecord: (record: Omit<ImportRecord, 'id' | 'status' | 'validationErrors' | 'isDuplicate'>) => void;
  
  // Async workflows
  processImageFile: (name: string, url: string) => Promise<void>;
  processCsvFile: (csvText: string) => Promise<void>;
  runValidationAndDuplicates: (existingHoldings: any[], existingTransactions: any[]) => void;
  executeImportAction: (portfolioStore: any) => Promise<void>;
  loadHistory: () => void;
}

export const useImportStore = create<ImportState>((set, get) => ({
  step: 1,
  importMethod: null,
  fileName: null,
  filePreviewUrl: null,
  rawText: '',
  records: [],
  confidence: 100,
  isProcessing: false,
  isImporting: false,
  mapping: {
    stockId: 'Symbol',
    units: 'Shares',
    averageCost: 'Average Cost',
    transactionDate: 'Purchase Date'
  },
  activeHistoryId: null,
  lastReport: null,
  historyList: [],

  setStep: (step) => set({ step }),

  setImportMethod: (method) => {
    set({ 
      importMethod: method, 
      step: 2,
      // Default mappings if CSV is selected
      mapping: {
        stockId: 'Symbol',
        units: 'Shares',
        averageCost: 'Average Cost',
        transactionDate: 'Purchase Date'
      }
    });
  },

  resetWizard: () => set({
    step: 1,
    importMethod: null,
    fileName: null,
    filePreviewUrl: null,
    rawText: '',
    records: [],
    confidence: 100,
    isProcessing: false,
    isImporting: false,
    lastReport: null
  }),

  setFileName: (name, url) => set({ fileName: name, filePreviewUrl: url }),

  setMapping: (mapping) => set({ mapping }),

  updateRecord: (id, updates) => {
    const updated = get().records.map(r => r.id === id ? { ...r, ...updates } : r);
    set({ records: updated });
  },

  deleteRecord: (id) => {
    const updated = get().records.filter(r => r.id !== id);
    set({ records: updated });
  },

  addRecord: (record) => {
    const newRecord: ImportRecord = {
      ...record,
      id: `man-rec-${Math.random().toString(36).substr(2, 9)}`,
      confidenceScore: 100,
      status: 'valid',
      validationErrors: [],
      isDuplicate: false
    };
    set({ records: [...get().records, newRecord] });
  },

  processImageFile: async (name, url) => {
    set({ isProcessing: true, fileName: name, filePreviewUrl: url });
    try {
      const res = await ocrService.processImage(name, url);
      set({ 
        records: res.records, 
        confidence: res.confidence, 
        rawText: res.rawTextPreview,
        step: 3
      });
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProcessing: false });
    }
  },

  processCsvFile: async (csvText) => {
    set({ isProcessing: true, rawText: csvText });
    try {
      const headers = csvService.detectHeaders(csvText);
      const suggested = csvService.suggestMapping(headers);
      set({ mapping: suggested });

      const parsedRecords = await csvService.parseToRecords(csvText, suggested);
      set({ 
        records: parsedRecords, 
        confidence: 100,
        step: 3
      });
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProcessing: false });
    }
  },

  runValidationAndDuplicates: (existingHoldings, existingTransactions) => {
    const { records } = get();
    // Validate syntax first
    const validated = validationService.validateRecords(records);
    // Identify duplicates next
    const finalRecords = duplicateService.enrichDuplicateStatus(validated, existingHoldings, existingTransactions);
    
    // Auto-advance step to resolving/previewing
    set({ records: finalRecords });
  },

  executeImportAction: async (portfolioStore) => {
    set({ isImporting: true });
    try {
      const { records, importMethod } = get();
      const report = await importService.executeImport(records, importMethod || 'manual', portfolioStore);
      set({ 
        lastReport: report,
        step: 7, // Flow completed: Portfolio Updated!
        historyList: historyService.getHistory() // Refresh history list
      });
    } catch (err) {
      console.error(err);
    } finally {
      set({ isImporting: false });
    }
  },

  loadHistory: () => {
    set({ historyList: historyService.getHistory() });
  }
}));
