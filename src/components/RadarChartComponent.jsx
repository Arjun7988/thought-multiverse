import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    const { subject, value } = payload[0].payload;
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2">
        <p className="text-gray-300 text-sm font-medium">{subject}</p>
        <p className="text-indigo-400 text-lg font-bold">{value}<span className="text-gray-500 text-xs">/100</span></p>
      </div>
    );
  }
  return null;
};

export default function RadarChartComponent({ scores }) {
  const data = [
    { subject: "Vision", value: scores.vision_score },
    { subject: "Execution", value: scores.execution_score },
    { subject: "Empathy", value: scores.empathy_score },
    { subject: "Innovation", value: scores.innovation_score },
    { subject: "Leadership", value: scores.leadership_score },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
          <PolarGrid stroke="#1f2937" strokeWidth={1} />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#9ca3af", fontSize: 12, fontWeight: 500 }}
          />
          <Radar
            name="Profile"
            dataKey="value"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.2}
            strokeWidth={2}
            dot={{ fill: "#6366f1", r: 4, strokeWidth: 0 }}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
