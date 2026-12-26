import React, { useEffect, useState } from 'react';
import { Download, MessageCircle, Users, X } from 'lucide-react';
import {
  exportLeadsCsv,
  fetchLeads,
  updateLeadStatus,
  type LeadStatus,
  type TravelLead,
} from '../services/leadsService';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface AdminLeadsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const statuses: LeadStatus[] = ['New', 'Contacted', 'Quoted', 'Booked'];

const statusColors: Record<LeadStatus, string> = {
  New: 'bg-[#e06d3b]/15 text-[#c85626]',
  Contacted: 'bg-blue-100 text-blue-800',
  Quoted: 'bg-[#165a51]/15 text-[#165a51]',
  Booked: 'bg-[#25d366]/20 text-[#0b2b26]',
};

export const AdminLeadsModal: React.FC<AdminLeadsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [leads, setLeads] = useState<TravelLead[]>([]);
  const [filterStatus, setFilterStatus] = useState<LeadStatus | 'All'>('All');

  useEffect(() => {
    if (!isOpen) return;
    setLeads(fetchLeads());
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered =
    filterStatus === 'All'
      ? leads
      : leads.filter((l) => l.status === filterStatus);

  const handleStatusChange = (id: string, status: LeadStatus) => {
    const updated = updateLeadStatus(id, status);
    setLeads(updated);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b2b26]/70 backdrop-blur-xs no-print"
      onClick={onClose}
    >
      <div
        className="bg-[#f9f8f4] border border-[#e2dfd7] rounded-[16px] shadow-2xl w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0b2b26] text-[#f9f8f4] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] bg-[#165a51] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Compass &amp; Co. — Leads Desk</h3>
              <p className="text-xs text-[#f9f8f4]/75 tabular-nums">
                {leads.length} total inquiries captured
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => exportLeadsCsv(filtered)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#165a51] hover:bg-[#165a51]/80 text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="bg-white border-b border-[#e2dfd7] px-6 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {(['All', ...statuses] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                filterStatus === st
                  ? 'bg-[#165a51] text-white'
                  : 'bg-[#f9f8f4] text-[#2d3b38] border border-[#e2dfd7]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Leads Table */}
        <div className="flex-1 overflow-auto p-6">
          <div className="bg-white border border-[#e2dfd7] rounded-[12px] overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#e2dfd7] bg-[#f9f8f4] text-xs font-semibold uppercase tracking-wider text-[#61736f]">
                  <th className="py-3 px-4">Traveler</th>
                  <th className="py-3 px-4">Destination &amp; Month</th>
                  <th className="py-3 px-4">Source / Notes</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Follow Up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#f9f8f4]/60">
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-[#0b2b26]">{lead.name}</p>
                      <p className="text-xs text-[#61736f] tabular-nums">
                        {lead.phone}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#2d3b38]">
                        {lead.destination}
                      </p>
                      <p className="text-xs text-[#61736f] tabular-nums">
                        {lead.month}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-xs font-medium text-[#165a51]">
                        {lead.source}
                      </p>
                      {lead.notes && (
                        <p className="text-xs text-[#61736f] mt-0.5">
                          {lead.notes}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(lead.id, e.target.value as LeadStatus)
                        }
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border-0 cursor-pointer focus:outline-none ${
                          statusColors[lead.status]
                        }`}
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <a
                        href={buildWhatsAppUrl({
                          customMessage: `Hi ${lead.name}! Following up from Compass & Co. regarding your ${lead.destination} trip in ${lead.month}. Ready to share your custom itinerary!`,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#25d366] hover:bg-[#1fb858] text-white text-xs font-semibold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
