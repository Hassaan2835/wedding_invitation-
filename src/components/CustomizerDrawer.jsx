import React, { useState } from 'react';
import { X, RotateCcw, Copy, Check } from 'lucide-react';

export function CustomizerDrawer({ isOpen, onClose, couple, onUpdateCouple, onReset }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    const next = { ...couple, [field]: value };
    if (field === 'groomFirst' || field === 'brideFirst') {
      const g = (field === 'groomFirst' ? value : couple.groomFirst).trim()[0] || 'Z';
      const b = (field === 'brideFirst' ? value : couple.brideFirst).trim()[0] || 'A';
      next.monogram = `${g.toUpperCase()} & ${b.toUpperCase()}`;
    }
    onUpdateCouple(next);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(couple, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm no-print">
      <div className="relative h-full w-full max-w-md overflow-y-auto border-l border-[#D4AF37]/40 bg-[#041914] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37]">
              Live Studio
            </p>
            <h2 className="font-display text-xl text-[#F3E5AB]">Personalize Invitation</h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#F3E5AB] hover:bg-[#D4AF37]/15 cursor-pointer"
            aria-label="Close customizer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs text-[#FBF8F1]/70">
          Preview your own couple names, parents, dates, and city instantly. Changes save automatically in your browser.
        </p>

        <div className="mt-5 space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
                Groom First Name
              </label>
              <input
                type="text"
                value={couple.groomFirst}
                onChange={(e) => handleChange('groomFirst', e.target.value)}
                className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
                Bride First Name
              </label>
              <input
                type="text"
                value={couple.brideFirst}
                onChange={(e) => handleChange('brideFirst', e.target.value)}
                className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
              Groom Full Name
            </label>
            <input
              type="text"
              value={couple.groomFull}
              onChange={(e) => handleChange('groomFull', e.target.value)}
              className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
              Bride Full Name
            </label>
            <input
              type="text"
              value={couple.brideFull}
              onChange={(e) => handleChange('brideFull', e.target.value)}
              className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
              Groom&apos;s Parents Line
            </label>
            <input
              type="text"
              value={couple.groomParents}
              onChange={(e) => handleChange('groomParents', e.target.value)}
              className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
              Bride&apos;s Parents Line
            </label>
            <input
              type="text"
              value={couple.brideParents}
              onChange={(e) => handleChange('brideParents', e.target.value)}
              className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
                Dates Display
              </label>
              <input
                type="text"
                value={couple.mainDateDisplay}
                onChange={(e) => handleChange('mainDateDisplay', e.target.value)}
                className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
                City
              </label>
              <input
                type="text"
                value={couple.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
              Wedding Hashtag
            </label>
            <input
              type="text"
              value={couple.hashtag}
              onChange={(e) => handleChange('hashtag', e.target.value)}
              className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#06231D] px-3 py-2 text-xs text-[#FBF8F1] focus:border-[#F3E5AB] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5 border-t border-[#D4AF37]/25 pt-5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#0B3B2E] px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-[#F3E5AB] hover:border-[#F3E5AB] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#D4AF37]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied JSON' : 'Copy Config'}</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/35 px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-[#FBF8F1]/80 hover:border-[#F3E5AB] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
