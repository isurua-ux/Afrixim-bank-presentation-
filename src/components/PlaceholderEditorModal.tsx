import React, { useEffect, useState } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import type { PresentationEditableState } from '../data/presentationTypes';
import {
  calculateInvestmentSummary,
  formatLslForInput,
  formatLslFull,
  formatLslOrPlaceholder,
  parseLslInput,
  resolveLineAmountLsl,
} from '../utils/financialModel';
import { assetUrl } from '../utils/assetUrl';

interface PlaceholderEditorModalProps {
  isOpen: boolean;
  initialTab: 'investment' | 'kpis' | 'photos';
  state: PresentationEditableState;
  onUpdateState: (next: PresentationEditableState) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

function buildInitialDrafts(state: PresentationEditableState): Record<string, string> {
  const drafts: Record<string, string> = {};
  for (const line of state.investmentLines) {
    drafts[line.id] = formatLslForInput(resolveLineAmountLsl(line));
  }
  return drafts;
}

export const PlaceholderEditorModal: React.FC<PlaceholderEditorModalProps> = ({
  isOpen,
  initialTab,
  state,
  onUpdateState,
  onResetDefaults,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'investment' | 'kpis' | 'photos'>(initialTab);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [draftAmounts, setDraftAmounts] = useState<Record<string, string>>(() =>
    buildInitialDrafts(state)
  );

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setUploadError(null);
      setDraftAmounts(buildInitialDrafts(state));
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const summary = calculateInvestmentSummary(state.investmentLines);

  const handleAmountChange = (id: string, rawValue: string) => {
    setDraftAmounts((prev) => ({ ...prev, [id]: rawValue }));
    const trimmed = rawValue.trim();
    if (!trimmed) {
      onUpdateState({
        ...state,
        investmentLines: state.investmentLines.map((line) =>
          line.id === id ? { ...line, amountLsl: null, amountUsd: undefined } : line
        ),
      });
      return;
    }

    const parsed = parseLslInput(rawValue);
    if (parsed !== null) {
      onUpdateState({
        ...state,
        investmentLines: state.investmentLines.map((line) =>
          line.id === id ? { ...line, amountLsl: parsed, amountUsd: undefined } : line
        ),
      });
    }
  };

  const handleAmountBlur = (id: string) => {
    const rawValue = draftAmounts[id] ?? '';
    const trimmed = rawValue.trim();
    if (!trimmed) {
      setDraftAmounts((prev) => ({ ...prev, [id]: '' }));
      return;
    }
    const parsed = parseLslInput(trimmed);
    if (parsed !== null) {
      setDraftAmounts((prev) => ({ ...prev, [id]: formatLslForInput(parsed) }));
    }
  };

  const handleReset = () => {
    onResetDefaults();
    const cleared: Record<string, string> = {};
    for (const line of state.investmentLines) {
      cleared[line.id] = '';
    }
    setDraftAmounts(cleared);
  };

  const handleKpiChange = (id: string, value: string) => {
    onUpdateState({
      ...state,
      kpis: state.kpis.map((kpi) =>
        kpi.id === id
          ? {
              ...kpi,
              targetValue: value,
              status: value.trim().length > 0 ? 'confirmed_target' : 'to_be_confirmed',
            }
          : kpi
      ),
    });
  };

  const handlePhotoUpload = (
    slot: 'practicalPhotoMain' | 'practicalPhotoSecondary',
    file: File | undefined
  ) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1200;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        onUpdateState({
          ...state,
          [slot]: dataUrl,
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'qiotaa-afreximbank-proposal-figures.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#04132E]/90 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Edit Investment, KPIs, and Brand Assets"
    >
      <div className="bg-[#061E44] border border-[#223C69] rounded-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1D355E]">
          <div>
            <h2 className="font-display font-bold text-lg text-white">
              Proposal Figures, KPIs &amp; Brand Media
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Update investment lines, KPI targets, or upload current QIOTAA batch practical photos.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close figure editor"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3 border-b border-[#1D355E] bg-[#04132E]">
          <div className="flex items-center gap-1.5 bg-[#0A224B] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('investment')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeTab === 'investment'
                  ? 'bg-[#A80F14] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Investment Budget ({summary.confirmedCount}/{summary.totalLines})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('kpis')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeTab === 'kpis'
                  ? 'bg-[#A80F14] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              5-Year KPIs ({state.kpis.filter((k) => k.targetValue.trim()).length}/{state.kpis.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('photos')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeTab === 'photos'
                  ? 'bg-[#A80F14] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Batch Photos &amp; PNG Logo
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#132B54] text-white hover:bg-[#1C3D75] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[#24406F] text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-3">
          {activeTab === 'investment' && (
            <>
              <div className="bg-[#04132E] border border-[#1E3762] rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <span className="text-xs font-semibold text-white block">
                    Calculated Quantified Capital Total (LSL)
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Enter amounts in LSL — millions shorthand supported (e.g. 20M, -20M, 1.5M, 500K, or exact value)
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono-tabular font-bold text-base text-[#D9B35F] block">
                    {summary.totalConfirmedLsl !== 0
                      ? formatLslOrPlaceholder(summary.totalConfirmedLsl)
                      : 'TO BE DETERMINED'}
                  </span>
                  {Math.abs(summary.totalConfirmedLsl) >= 1_000_000 && (
                    <span className="font-mono-tabular text-[10px] text-slate-400">
                      {formatLslFull(summary.totalConfirmedLsl)}
                    </span>
                  )}
                </div>
              </div>

              {state.investmentLines.map((line) => {
                const draft = draftAmounts[line.id] ?? '';
                const trimmed = draft.trim();
                const parsedDraft = trimmed ? parseLslInput(trimmed) : null;
                const isInvalid = trimmed.length > 0 && parsedDraft === null && trimmed !== '-';
                const resolvedAmount = resolveLineAmountLsl(line);

                return (
                  <div
                    key={line.id}
                    className="bg-[#08224A] border border-[#1D355E] rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <label
                        htmlFor={`inv-${line.id}`}
                        className="text-xs font-semibold text-white block"
                      >
                        {line.category}
                      </label>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {line.phase} · {line.benchmarkNote}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono-tabular font-semibold text-[#D9B35F]">
                          LSL
                        </span>
                        <input
                          id={`inv-${line.id}`}
                          type="text"
                          inputMode="text"
                          value={draft}
                          onChange={(e) => handleAmountChange(line.id, e.target.value)}
                          onBlur={() => handleAmountBlur(line.id)}
                          placeholder="e.g. 20M or -20M"
                          aria-invalid={isInvalid}
                          className={`w-44 bg-[#04132E] border rounded-md px-3 py-1.5 text-xs font-mono-tabular text-white placeholder:text-slate-500 focus:outline-none ${
                            isInvalid
                              ? 'border-red-400 focus:border-red-400'
                              : 'border-[#2B4B80] focus:border-[#C69B3D]'
                          }`}
                        />
                      </div>
                      {isInvalid ? (
                        <span className="text-[10px] text-red-300">
                          Use e.g. 20M, -20M, 1.5M, or 20000000
                        </span>
                      ) : (
                        resolvedAmount !== null &&
                        Math.abs(resolvedAmount) >= 1_000_000 && (
                          <span className="text-[10px] font-mono-tabular text-slate-400">
                            = {formatLslFull(resolvedAmount)}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </>
          )}

          {activeTab === 'kpis' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {state.kpis.map((kpi) => (
                <div
                  key={kpi.id}
                  className="bg-[#08224A] border border-[#1D355E] rounded-lg p-3.5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <label
                      htmlFor={`kpi-${kpi.id}`}
                      className="text-xs font-semibold text-white block"
                    >
                      {kpi.label}
                    </label>
                    <p className="text-[11px] text-slate-400 mt-0.5">{kpi.benchmarkRange}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      id={`kpi-${kpi.id}`}
                      type="text"
                      value={kpi.targetValue}
                      onChange={(e) => handleKpiChange(kpi.id, e.target.value)}
                      placeholder="TO BE CONFIRMED"
                      className="flex-1 bg-[#04132E] border border-[#2B4B80] rounded-md px-3 py-1.5 text-xs font-mono-tabular text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C69B3D]"
                    />
                    <span className="text-[11px] font-mono-tabular text-slate-400 shrink-0">
                      {kpi.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="space-y-4">
              {/* Recreated Transparent PNG Logo Showcase + Download */}
              <div className="bg-[#04132E] border border-[#1E3762] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="bg-white rounded-lg p-2.5 shrink-0">
                    <img
                      src={assetUrl('/assets/qiotaa-logo.png')}
                      alt="Recreated QIOTAA Transparent PNG Logo"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      QIOTAA Official Brand Assets (Recreated Transparent PNG)
                    </p>
                    <p className="text-[11px] text-slate-300 mt-1">
                      Deep Navy (#061E44), Institutional Crimson (#A80F14), and transparent background ready for print or slides.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={assetUrl('/assets/qiotaa-logo.png')}
                    download="QIOTAA-Logo-Transparent.png"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#C69B3D] text-[#04132E] hover:bg-[#D9B35F] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Logo PNG
                  </a>
                  <a
                    href={assetUrl('/assets/qiotaa-crest.png')}
                    download="QIOTAA-Crest-Transparent.png"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#132B54] text-white hover:bg-[#1C3D75] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Crest PNG
                  </a>
                </div>
              </div>

              {uploadError && (
                <p className="text-xs text-red-300 bg-red-950/50 border border-red-700/50 rounded-lg px-3 py-2">
                  {uploadError}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#08224A] border border-[#1D355E] rounded-xl p-4 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Slide 6 · Current Batch Practical Session Photo
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Upload a real photograph from QIOTAA&apos;s current student sewing or pattern cohorts.
                    </p>
                  </div>
                  {state.practicalPhotoMain && (
                    <img
                      src={state.practicalPhotoMain}
                      alt="Uploaded batch practical session preview"
                      className="h-32 w-full object-cover rounded-lg border border-white/15"
                    />
                  )}
                  <div className="flex items-center gap-2">
                    <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-[#132B54] border border-[#2B4B80] text-white hover:bg-[#1C3D75] transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Choose Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handlePhotoUpload('practicalPhotoMain', e.target.files?.[0])}
                      />
                    </label>
                    {state.practicalPhotoMain && (
                      <button
                        type="button"
                        onClick={() => onUpdateState({ ...state, practicalPhotoMain: undefined })}
                        className="px-3 py-2 rounded-lg text-xs text-slate-300 border border-[#24406F] hover:text-white"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <div className="bg-[#08224A] border border-[#1D355E] rounded-xl p-4 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Slide 5 · Institutional &amp; Lab Practical Photo
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Upload a secondary classroom, merchandising, or testing workshop photo.
                    </p>
                  </div>
                  {state.practicalPhotoSecondary && (
                    <img
                      src={state.practicalPhotoSecondary}
                      alt="Uploaded secondary practical session preview"
                      className="h-32 w-full object-cover rounded-lg border border-white/15"
                    />
                  )}
                  <div className="flex items-center gap-2">
                    <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-[#132B54] border border-[#2B4B80] text-white hover:bg-[#1C3D75] transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Choose Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          handlePhotoUpload('practicalPhotoSecondary', e.target.files?.[0])
                        }
                      />
                    </label>
                    {state.practicalPhotoSecondary && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateState({ ...state, practicalPhotoSecondary: undefined })
                        }
                        className="px-3 py-2 rounded-lg text-xs text-slate-300 border border-[#24406F] hover:text-white"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-[#1D355E] bg-[#04132E] flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold bg-[#C69B3D] text-[#04132E] rounded-lg hover:bg-[#D9B35F] transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
