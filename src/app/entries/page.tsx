"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header, { PageHeader } from "@/components/Header";
import { ChevronLeft, ChevronRight, Search, Filter } from "lucide-react";
import { fetchAnalytics, EntryExitRecord } from "@/lib/api";

export default function EntriesPage() {
  const [entries, setEntries] = useState<EntryExitRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(5); // fallback to match UI

  const fallbackEntries: EntryExitRecord[] = [
    { id: "1", visitorName: "Alice Johnson", gender: "Female", entryTime: "11:05 AM", exitTime: "--", dwellTime: "--" },
    { id: "2", visitorName: "Brian Smith", gender: "Male", entryTime: "11:03 AM", exitTime: "--", dwellTime: "--" },
    { id: "3", visitorName: "Catherine Lee", gender: "Female", entryTime: "11:00 AM", exitTime: "--", dwellTime: "--" },
    { id: "4", visitorName: "David Brown", gender: "Male", entryTime: "10:50 AM", exitTime: "11:10 AM", dwellTime: "00:20" },
    { id: "5", visitorName: "Eva White", gender: "Female", entryTime: "11:20 AM", exitTime: "11:30 AM", dwellTime: "00:10" },
    { id: "6", visitorName: "Frank Green", gender: "Male", entryTime: "11:50 AM", exitTime: "12:10 AM", dwellTime: "00:20" },
    { id: "7", visitorName: "Grace Taylor", gender: "Female", entryTime: "10:50 AM", exitTime: "11:10 AM", dwellTime: "00:20" },
    { id: "8", visitorName: "Henry Wilson", gender: "Male", entryTime: "10:50 AM", exitTime: "11:10 AM", dwellTime: "00:20" },
    { id: "9", visitorName: "Isabella Martinez", gender: "Female", entryTime: "10:50 AM", exitTime: "11:10 AM", dwellTime: "00:20" },
    { id: "10", visitorName: "Jack Thompson", gender: "Male", entryTime: "10:50 AM", exitTime: "11:10 AM", dwellTime: "00:20" },
  ];

  useEffect(() => {
    async function loadEntries() {
      setLoading(true);
      try {
        const response = await fetchAnalytics<{ data: EntryExitRecord[]; totalPages: number }>(
          "/analytics/entry-exit",
          { page, limit: 10 }
        );

        if (response?.data?.length) {
          setEntries(response.data);
          setTotalPages(response.totalPages || 1);
        } else {
          setEntries(fallbackEntries);
        }
      } catch {
        setEntries(fallbackEntries);
      } finally {
        setLoading(false);
      }
    }

    loadEntries();
  }, [page]);

  // Pagination UI like screenshot: 1 2 3 ... last
  const pageButtons = useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);

    // Show: 1 2 3 ... last
    return [1, 2, 3, -1, totalPages]; // -1 means "..."
  }, [totalPages]);

  return (
    <div className="flex flex-col h-screen w-full bg-[#f9fafb]">
      <Header title="" />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-auto p-8">
          {/* ✅ FIXED: should be Crowd Entries (not Overview) */}
          <PageHeader title="Crowd Entries" />

          <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/60">
              <h3 className="font-bold text-gray-700">Overview</h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-200 rounded text-gray-500">
                  <Search size={18} />
                </button>
                <button className="p-2 hover:bg-gray-200 rounded text-gray-500">
                  <Filter size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 text-sm font-semibold border-b border-gray-200">
                    <th className="p-4 py-3">Name</th>
                    <th className="p-4 py-3">Sex</th>
                    <th className="p-4 py-3">Entry</th>
                    <th className="p-4 py-3">Exit</th>
                    <th className="p-4 py-3">Dwell Time</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-gray-500">
                        Loading entries...
                      </td>
                    </tr>
                  ) : (
                    entries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                              {entry.visitorName?.charAt(0) || "?"}
                            </div>
                            <span className="font-medium text-gray-700">{entry.visitorName}</span>
                          </div>
                        </td>
                        <td className="p-4 py-3 text-gray-500 text-sm">{entry.gender}</td>
                        <td className="p-4 py-3 text-gray-500 text-sm">{entry.entryTime}</td>
                        <td className="p-4 py-3 text-gray-500 text-sm">{entry.exitTime || "--"}</td>
                        <td className="p-4 py-3 text-gray-500 text-sm font-medium">
                          {entry.dwellTime || "--"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* ✅ Pagination like screenshot */}
            <div className="flex items-center justify-center gap-3 p-5 border-t border-gray-200 bg-white">
              <button
                className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-40"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {pageButtons.map((p, idx) =>
                  p === -1 ? (
                    <span key={`dots-${idx}`} className="px-2 text-gray-500">
                      ...
                    </span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={[
                        "w-8 h-8 rounded-md text-sm font-medium",
                        p === page
                          ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                          : "text-gray-600 hover:bg-gray-100",
                      ].join(" ")}
                    >
                      {p}
                    </button>
                  )
                )}
              </div>

              <button
                className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-40"
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
