import { useVisitorsByHourOfDayQuery } from "@/features/analytics/api/analytics";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { BarChart } from "@mui/x-charts/BarChart";
import { useMemo } from "react";
import Panel from "./Panel";

const hourLabels = Array.from({ length: 24 }, (_, hour) => `${String(hour).padStart(2, "0")}:00`);

export default function HourlyClicksChart() {
  const { data, isLoading, error } = useVisitorsByHourOfDayQuery();

  const values = useMemo(() => {
    const byHour = new Map((data ?? []).map((item) => [item.hour, item.avg_visitors]));
    return Array.from({ length: 24 }, (_, hour) => byHour.get(hour) ?? 0);
  }, [data]);

  return (
    <Panel title="Clicks by hour" subtitle="Peak activity during the day">
      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress size={24} />
        </Box>
      ) : error ? (
        <Alert severity="error">{error.message}</Alert>
      ) : (
        <BarChart
          height={280}
          hideLegend
          xAxis={[
            {
              scaleType: "band",
              data: hourLabels,
              tickLabelInterval: (_, index) => index % 3 === 0,
            },
          ]}
          series={[{ label: "Avg. clicks", data: values }]}
        />
      )}
    </Panel>
  );
}