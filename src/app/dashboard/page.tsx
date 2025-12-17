"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header, { PageHeader } from "@/components/Header";
import MetricCard from "@/components/MetricCard";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { fetchAnalytics, DemographicsData } from "@/lib/api";
import { io } from "socket.io-client";

// Initial Mock Data (Fallback)
const initialChartData = [
  { time: "08:00", count: 140 },
  { time: "09:00", count: 155 },
  { time: "10:00", count: 160 },
  { time: "12:00", count: 175 },
  { time: "14:00", count: 185 },
  { time: "16:00", count: 180 },
];

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    dwell: "08min 30sec",
    footfall: 2436,
    occupancy: 734,
  });

  const [chartData, setChartData] = useState<any[]>(initialChartData);
  const [liveStatus, setLiveStatus] = useState(true);

  const [demographics, setDemographics] = useState<DemographicsData>({
    male: 55,
    female: 45,
    history: [
      { time: "08:00", male: 40, female: 35 },
      { time: "10:00", male: 55, female: 45 },
      { time: "12:00", male: 60, female: 50 },
      { time: "14:00", male: 65, female: 55 },
      { time: "16:00", male: 50, female: 40 },
    ],
  });

  // Fetch Initial Data
  useEffect(() => {
    async function loadData() {
      try {
        const [dwellData, footfallData, occupancyData, demographicsData] =
          await Promise.all([
            fetchAnalytics<{ value: string }>("/analytics/dwell"),
            fetchAnalytics<{ value: number }>("/analytics/footfall"),
            fetchAnalytics<{ value: number }>("/analytics/occupancy"),
            fetchAnalytics<DemographicsData>("/analytics/demographics"),
          ]);

        if (dwellData) setMetrics((prev) => ({ ...prev, dwell: dwellData.value }));
        if (footfallData)
          setMetrics((prev) => ({ ...prev, footfall: footfallData.value }));
        if (occupancyData)
          setMetrics((prev) => ({ ...prev, occupancy: occupancyData.value }));
        if (demographicsData) setDemographics(demographicsData);
      } catch {
        console.log("API fetch failed, using fallback mock.");
      }
    }

    loadData();
  }, []);

  // Socket.IO Integration
  useEffect(() => {
    const socket = io("https://hiring-dev.internal.kloudspot.com", {
      transports: ["websocket"],
      path: "/socket.io",
    });

    socket.on("connect", () => {
      setLiveStatus(true);
    });

    socket.on("disconnect", () => {
      setLiveStatus(false);
    });

    socket.on("live_occupancy", (data: any) => {
      if (data?.count) {
        setMetrics((prev) => ({ ...prev, occupancy: data.count }));
        setChartData((prev) => {
          const newPoint = {
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            count: data.count,
          };
          const next = [...prev, newPoint];
          return next.length > 15 ? next.slice(next.length - 15) : next;
        });
      }
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div className="flex flex-col h-screen w-full bg-[#f9fafb]">
      <Header title="" />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-auto p-8">
          <PageHeader title="Overview" />

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <MetricCard
              label="Live Occupancy"
              value={metrics.occupancy}
              change="10% More than yesterday"
              trend="up"
            />
            <MetricCard
              label="Today's Footfall"
              value={metrics.footfall.toLocaleString()}
              change="10% Less than yesterday"
              trend="down"
            />
            <MetricCard
              label="Avg Dwell Time"
              value={metrics.dwell}
              change="6% More than yesterday"
              trend="up"
            />
          </div>

          {/* Overall Occupancy Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-[450px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-gray-800">Overall Occupancy</h3>
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    liveStatus ? "bg-[var(--primary)] animate-pulse" : "bg-gray-400"
                  }`}
                />
                <span className="text-xs font-bold uppercase text-gray-500">Live</span>
              </div>
            </div>

            <div className="flex-1 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00897b" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#00897b" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#9ca3af", fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9ca3af", fontSize: 12 }} dx={-10} />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    cursor={{ stroke: "#00897b", strokeWidth: 1, strokeDasharray: "3 3" }}
                  />

                  <Area type="monotone" dataKey="count" stroke="#00897b" strokeWidth={3} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Demographics */}
          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Demographics</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Donut Chart */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col">
                <h3 className="font-bold text-lg text-gray-800 mb-2">Chart of Demographics</h3>

                <div className="flex-1 flex flex-col items-center justify-center relative min-h-[280px]">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Males", value: demographics.male },
                          { name: "Females", value: demographics.female },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={85}
                        dataKey="value"
                        startAngle={90}
                        endAngle={-270}
                        stroke="none"
                      >
                        <Cell fill="#00897b" />
                        <Cell fill="#b2dfdb" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                      Total Crowd
                    </p>
                    <p className="font-bold text-2xl text-gray-800">100%</p>
                  </div>

                  <div className="w-full mt-2 pl-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00897b]" />
                      <span className="font-bold text-gray-800 text-sm">
                        {demographics.male}% Males
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#b2dfdb]" />
                      <span className="font-bold text-gray-800 text-sm">
                        {demographics.female}% Females
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Demographics Analysis */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 lg:col-span-2 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-bold text-lg text-gray-800">Demographics Analysis</h3>
                  <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00897b]" />
                      Male
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#b2dfdb]" />
                      Female
                    </div>
                  </div>
                </div>

                <div className="flex-1 w-full min-h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={demographics.history} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                      <defs>
                        <linearGradient id="colorMale" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00897b" stopOpacity={0.05} />
                          <stop offset="95%" stopColor="#00897b" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorFemale" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#b2dfdb" stopOpacity={0.05} />
                          <stop offset="95%" stopColor="#b2dfdb" stopOpacity={0} />
                        </linearGradient>
                      </defs>

                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                      <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#9ca3af", fontSize: 12 }} dy={15} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9ca3af", fontSize: 12 }} dx={-10} />

                      <Tooltip
                        contentStyle={{
                          borderRadius: "8px",
                          border: "none",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        }}
                      />

                      <Area type="monotone" dataKey="male" stroke="#00897b" strokeWidth={2} fill="url(#colorMale)" />
                      <Area type="monotone" dataKey="female" stroke="#b2dfdb" strokeWidth={2} fill="url(#colorFemale)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
