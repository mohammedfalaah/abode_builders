"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  Download,
  Phone,
  MessageSquare,
  Trash2,
  Eye,
  X,
  Loader2,
  Send,
} from "lucide-react";
import { useToast } from "./ToastContext";
import ConfirmModal from "./ConfirmModal";

interface EnquiryNote {
  id: string;
  author_name: string;
  note: string;
  created_at: string;
}

interface EnquiryRow {
  id: string;
  customer_name: string;
  phone_number: string;
  email: string;
  project_location: string;
  project_type: string;
  estimated_budget: string | null;
  message: string;
  status: "new" | "contacted" | "follow_up" | "converted" | "closed";
  created_at: string;
  enquiry_notes?: EnquiryNote[];
}

const STATUS_LABELS: Record<EnquiryRow["status"], string> = {
  new: "New",
  contacted: "Contacted",
  follow_up: "Follow-up",
  converted: "Converted",
  closed: "Closed",
};

export default function EnquiriesManager() {
  const { toast } = useToast();
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selected, setSelected] = useState<EnquiryRow | null>(null);
  const [noteInput, setNoteInput] = useState("");
  const [addingNote, setAddingNote] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<EnquiryRow | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (search) params.set("search", search);
      if (dateFrom) params.set("dateFrom", dateFrom);
      if (dateTo) params.set("dateTo", dateTo);

      const res = await fetch(`/api/admin/enquiries?${params.toString()}`);
      const json = await res.json();
      if (res.ok) {
        setEnquiries(json.enquiries || []);
        if (selected) {
          const updated = (json.enquiries || []).find(
            (e: EnquiryRow) => e.id === selected.id
          );
          if (updated) setSelected(updated);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search, dateFrom, dateTo, selected?.id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateStatus = async (id: string, status: EnquiryRow["status"]) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      toast(`Status updated to ${STATUS_LABELS[status]}`, "success");
      window.dispatchEvent(new Event("abode:enquiries-updated"));
      loadData();
    } else {
      toast("Failed to update status", "error");
    }
  };

  const addNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !noteInput.trim()) return;
    setAddingNote(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selected.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: noteInput.trim() }),
      });
      if (res.ok) {
        toast("Internal note added", "success");
        setNoteInput("");
        loadData();
      }
    } finally {
      setAddingNote(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/enquiries/${deleteTarget.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast("Enquiry deleted", "info");
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
      loadData();
    }
  };

  const exportCsvUrl = () => {
    const params = new URLSearchParams({ format: "csv" });
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (search) params.set("search", search);
    if (dateFrom) params.set("dateFrom", dateFrom);
    if (dateTo) params.set("dateTo", dateTo);
    return `/api/admin/enquiries?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Filters & Export */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DDCC] shadow-xs flex flex-col xl:flex-row gap-3 items-stretch xl:items-center justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-2.5 flex-1">
          <div className="relative sm:col-span-2 lg:flex-1 lg:min-w-[200px] lg:max-w-xs">
            <Search className="w-4 h-4 text-[#8A7158] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer, phone, location..."
              className="w-full min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] pl-10 pr-3 py-2 text-xs outline-none focus:border-[#8A7158]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="follow_up">Follow-up</option>
            <option value="converted">Converted</option>
            <option value="closed">Closed</option>
          </select>

          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
            title="From date"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
            title="To date"
          />
        </div>

        <a
          href={exportCsvUrl()}
          className="w-full xl:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white text-xs font-semibold transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </a>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#E8DDCC] shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-16 flex justify-center text-[#8A7158]">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        ) : enquiries.length === 0 ? (
          <div className="py-16 text-center text-xs text-[#252522]/60">
            No customer enquiries match your filters.
          </div>
        ) : (
          <>
            {/* Mobile Stacked Enquiry Cards (< md) */}
            <div className="md:hidden divide-y divide-[#E8DDCC]">
              {enquiries.map((enq) => {
                const cleanPhone = enq.phone_number.replace(/[^0-9]/g, "");
                return (
                  <div key={enq.id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-[#252522] truncate">
                          {enq.customer_name}
                        </p>
                        <p className="text-xs text-[#252522]/60 truncate">{enq.email}</p>
                      </div>
                      <span className="text-[11px] text-[#252522]/55 shrink-0">
                        {new Date(enq.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="text-xs text-[#8A7158] font-medium">
                      {enq.project_type} • {enq.project_location}
                      {enq.estimated_budget ? ` • ${enq.estimated_budget}` : ""}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`tel:${enq.phone_number}`}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] text-xs font-medium text-[#252522]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#8A7158]" />
                        <span>{enq.phone_number}</span>
                      </a>
                      {cleanPhone && (
                        <a
                          href={`https://wa.me/${cleanPhone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#777B63]/15 text-[#777B63] text-xs font-semibold"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          updateStatus(enq.id, e.target.value as EnquiryRow["status"])
                        }
                        className="min-h-[40px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-1.5 text-xs font-semibold outline-none"
                      >
                        {Object.entries(STATUS_LABELS).map(([k, label]) => (
                          <option key={k} value={k}>
                            {label}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelected(enq)}
                          className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#E8DDCC]"
                          title="View details & notes"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(enq)}
                          className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#E8DDCC] text-red-600"
                          title="Delete enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table (md+) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F6F1] border-b border-[#E8DDCC] text-[10px] uppercase tracking-wider text-[#8A7158] font-bold">
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Project Details</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDCC]">
                {enquiries.map((enq) => {
                  const cleanPhone = enq.phone_number.replace(/[^0-9]/g, "");
                  return (
                    <tr key={enq.id} className="hover:bg-[#F8F6F1]/50">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#252522]">{enq.customer_name}</p>
                        <p className="text-[11px] text-[#252522]/55">{enq.email}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:${enq.phone_number}`}
                            className="inline-flex items-center gap-1 text-[#252522] hover:text-[#8A7158] font-medium"
                          >
                            <Phone className="w-3 h-3" />
                            <span>{enq.phone_number}</span>
                          </a>
                          {cleanPhone && (
                            <a
                              href={`https://wa.me/${cleanPhone}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded-md bg-[#777B63]/15 text-[#777B63] hover:bg-[#777B63] hover:text-white transition-colors"
                              title="Message on WhatsApp"
                            >
                              <MessageSquare className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-[#252522]">{enq.project_type}</p>
                        <p className="text-[11px] text-[#8A7158]">
                          {enq.project_location}
                          {enq.estimated_budget ? ` • ${enq.estimated_budget}` : ""}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            updateStatus(enq.id, e.target.value as EnquiryRow["status"])
                          }
                          className="rounded-lg bg-[#F8F6F1] border border-[#E8DDCC] px-2.5 py-1 text-[11px] font-semibold outline-none"
                        >
                          {Object.entries(STATUS_LABELS).map(([k, label]) => (
                            <option key={k} value={k}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-[#252522]/65">
                        {new Date(enq.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            onClick={() => setSelected(enq)}
                            className="p-1.5 rounded-lg border border-[#E8DDCC] hover:border-[#8A7158]"
                            title="View details & notes"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(enq)}
                            className="p-1.5 rounded-lg border border-[#E8DDCC] text-red-600"
                            title="Delete enquiry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </>
        )}
      </div>

      {/* Enquiry Details & Internal Notes Modal */}
      {selected && (
        <div className="fixed inset-0 z-[80] bg-[#252522]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8DDCC] shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8DDCC] flex items-center justify-between bg-[#F8F6F1]">
              <div>
                <h3 className="text-base font-semibold">{selected.customer_name}</h3>
                <p className="text-xs text-[#8A7158]">
                  {selected.project_type} • {selected.project_location}
                </p>
              </div>
              <button onClick={() => setSelected(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8F6F1] p-4 rounded-2xl border border-[#E8DDCC]">
                <div>
                  <span className="text-[#8A7158] font-bold uppercase text-[10px]">Phone</span>
                  <p className="font-semibold mt-0.5">{selected.phone_number}</p>
                </div>
                <div>
                  <span className="text-[#8A7158] font-bold uppercase text-[10px]">Email</span>
                  <p className="font-semibold mt-0.5">{selected.email}</p>
                </div>
                <div>
                  <span className="text-[#8A7158] font-bold uppercase text-[10px]">Budget</span>
                  <p className="font-semibold mt-0.5">
                    {selected.estimated_budget || "Not specified"}
                  </p>
                </div>
                <div>
                  <span className="text-[#8A7158] font-bold uppercase text-[10px]">Submitted</span>
                  <p className="font-semibold mt-0.5">
                    {new Date(selected.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <div>
                <span className="text-[#8A7158] font-bold uppercase text-[10px] block mb-1.5">
                  Customer Message
                </span>
                <p className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#E8DDCC] text-sm leading-relaxed">
                  {selected.message}
                </p>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${selected.phone_number}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#252522] text-white font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Customer
                </a>
                <a
                  href={`https://wa.me/${selected.phone_number.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#777B63] text-white font-semibold"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Customer
                </a>
              </div>

              {/* Internal Notes */}
              <div className="pt-4 border-t border-[#E8DDCC] space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A7158]">
                  Internal Team Notes
                </h4>
                <form onSubmit={addNote} className="flex gap-2">
                  <input
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Add internal follow-up note..."
                    className="flex-1 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-xs outline-none"
                  />
                  <button
                    type="submit"
                    disabled={addingNote}
                    className="px-4 py-2 rounded-xl bg-[#252522] text-white font-semibold inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Add
                  </button>
                </form>

                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {(selected.enquiry_notes || []).map((n) => (
                    <div
                      key={n.id}
                      className="p-3 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC]"
                    >
                      <div className="flex justify-between text-[10px] text-[#8A7158] font-semibold mb-1">
                        <span>{n.author_name}</span>
                        <span>{new Date(n.created_at).toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-[#252522]">{n.note}</p>
                    </div>
                  ))}
                  {(!selected.enquiry_notes || selected.enquiry_notes.length === 0) && (
                    <p className="text-xs text-[#252522]/50">No internal notes yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Enquiry"
        description={`Delete enquiry from "${deleteTarget?.customer_name}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
