import { ArrowUp, ArrowDown } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  changeText?: string;
  trend?: "up" | "down";
}

export default function MetricCard({
  label,
  value,
  changeText,
  trend,
}: MetricCardProps) {
  const isUp = trend === "up";

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition">
      <h3 className="text-sm font-medium text-gray-500 mb-2 uppercase">
        {label}
      </h3>

      <div className="text-3xl font-bold text-gray-900 mb-3">
        {value}
      </div>

      {changeText && (
        <div className="flex items-center gap-2 text-sm">
          <span
            className={`flex items-center gap-1 font-semibold ${
              isUp ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {isUp ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
            {changeText}
          </span>
        </div>
      )}
    </div>
  );
}
