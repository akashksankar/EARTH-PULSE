import React from 'react';
import { VerificationStatus } from '../types';
import { ShieldCheck, CheckCircle2, BookOpen, Users, AlertCircle, Clock, ShieldX } from 'lucide-react';

interface VerificationBadgeProps {
  status: VerificationStatus;
  className?: string;
  showLabel?: boolean;
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  status,
  className = '',
  showLabel = true,
}) => {
  switch (status) {
    case 'verified_data':
    case 'verified':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 ${className}`}
          title="Verified through official station telemetry or sensor network"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          {showLabel && <span>VERIFIED DATA</span>}
        </span>
      );

    case 'official_source':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20 ${className}`}
          title="Issued directly by an official government agency or environmental agency"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
          {showLabel && <span>OFFICIAL SOURCE</span>}
        </span>
      );

    case 'research':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20 ${className}`}
          title="Peer-reviewed scientific literature or institutional report"
        >
          <BookOpen className="w-3.5 h-3.5 text-purple-300" />
          {showLabel && <span>PEER RESEARCH</span>}
        </span>
      );

    case 'community_report':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 ${className}`}
          title="Submitted by community member; pending institutional verification"
        >
          <Users className="w-3.5 h-3.5 text-amber-400" />
          {showLabel && <span>COMMUNITY REPORT</span>}
        </span>
      );

    case 'under_review':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 ${className}`}
          title="Currently under review by environmental verification officers"
        >
          <Clock className="w-3.5 h-3.5 text-indigo-300" />
          {showLabel && <span>UNDER REVIEW</span>}
        </span>
      );

    case 'unverified_observation':
    case 'unverified':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-slate-500/10 text-slate-400 border border-slate-500/20 ${className}`}
          title="Unverified citizen observation"
        >
          <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
          {showLabel && <span>UNVERIFIED REPORT</span>}
        </span>
      );

    case 'disputed':
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20 ${className}`}
          title="Disputed dataset or report"
        >
          <ShieldX className="w-3.5 h-3.5 text-rose-400" />
          {showLabel && <span>DISPUTED</span>}
        </span>
      );

    default:
      return null;
  }
};
