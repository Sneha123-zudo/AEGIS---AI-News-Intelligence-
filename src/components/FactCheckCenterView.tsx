import React, { useState } from 'react';
import { CheckCircle2, ShieldAlert, Sparkles, Send, FileCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { FactCheckClaim } from '../types';

interface FactCheckCenterViewProps {
  factClaims: FactCheckClaim[];
  onVerifyCustomClaim: (claimText: string) => Promise<any>;
  darkMode: boolean;
}

export const FactCheckCenterView: React.FC<FactCheckCenterViewProps> = ({
  factClaims,
  onVerifyCustomClaim,
  darkMode,
}) => {
  const [userClaimInput, setUserClaimInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [customVerificationResult, setCustomVerificationResult] = useState<any>(null);

  const handleSubmitVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userClaimInput.trim() || loading) return;

    setLoading(true);
    try {
      const result = await onVerifyCustomClaim(userClaimInput);
      setCustomVerificationResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div>
        <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          <span>AI Fact Verification & Disinformation Audit Engine</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Automated cross-referencing of headlines, social media claims, and press statements against official institutional records.
        </p>
      </div>

      {/* Live AI Claim Verification Input Box */}
      <div
        className={`p-6 rounded-2xl border ${
          darkMode
            ? 'bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900 border-slate-800'
            : 'bg-gradient-to-r from-emerald-50 via-white to-emerald-50 border-emerald-200'
        }`}
      >
        <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 font-bold mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Run Real-Time Gemini AI Claim Audit</span>
        </div>

        <form onSubmit={handleSubmitVerification} className="flex gap-2">
          <input
            type="text"
            value={userClaimInput}
            onChange={(e) => setUserClaimInput(e.target.value)}
            placeholder="Enter any claim or headline (e.g. 'Is the European Union banning open-source LLMs?')..."
            className={`flex-1 px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
              darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
            }`}
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all shrink-0"
          >
            {loading ? (
              <span className="flex items-center space-x-1.5">
                <span className="h-3 w-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                <span>Auditing...</span>
              </span>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Verify Claim</span>
              </>
            )}
          </button>
        </form>

        {/* Live Audit Result Box */}
        {customVerificationResult && (
          <div className="mt-5 p-5 rounded-xl border border-emerald-500/40 bg-slate-950/80 space-y-3 font-mono text-xs animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-slate-400">AUDIT VERDICT</span>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                  {customVerificationResult.verdict}
                </span>
                <span className="text-slate-200 font-bold">
                  Truth Index: {customVerificationResult.truthScore}%
                </span>
              </div>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">RATIONALE & ANALYSIS:</span>
              <p className="text-slate-200 font-sans text-xs mt-1 leading-relaxed">
                {customVerificationResult.rationale}
              </p>
            </div>

            {customVerificationResult.keyEvidence?.length > 0 && (
              <div>
                <span className="text-slate-400 block text-[11px] mb-1">KEY CITED EVIDENCE:</span>
                <div className="space-y-1 text-slate-300 font-sans">
                  {customVerificationResult.keyEvidence.map((ev: string, i: number) => (
                    <div key={i} className="flex items-start space-x-2 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ev}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pre-loaded Fact Check Database */}
      <div className="space-y-4">
        <h2 className="font-bold font-mono text-sm text-slate-200 uppercase tracking-wider">
          Audited Intelligence Claims Database ({factClaims.length})
        </h2>

        <div className="space-y-3">
          {factClaims.map((claim) => (
            <div
              key={claim.id}
              className={`p-5 rounded-2xl border space-y-3 ${
                darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 font-mono text-xs">
                <div>
                  <span className="text-slate-400 text-[10px]">Claim Source: {claim.claimedBy}</span>
                  <h3 className="font-bold text-sm text-slate-100 font-sans mt-0.5">"{claim.claim}"</h3>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <span
                    className={`px-2.5 py-1 rounded font-bold uppercase text-[10px] ${
                      claim.verdict === 'VERIFIED'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : claim.verdict === 'CONTRADICTED'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {claim.verdict}
                  </span>
                  <span className="text-slate-200 font-bold">Truth Score: {claim.truthScore}%</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/80">
                {claim.rationale}
              </p>

              {claim.supportingSources.length > 0 && (
                <div className="pt-2 text-[11px] font-mono text-slate-400 space-y-1">
                  <span>Official Supporting Sources:</span>
                  {claim.supportingSources.map((src, idx) => (
                    <div key={idx} className="text-emerald-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                      <span>{src.name}: "{src.excerpt}"</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
