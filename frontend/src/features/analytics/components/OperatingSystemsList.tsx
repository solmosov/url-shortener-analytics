import { useVisitorsByOsQuery } from "@/features/analytics/api/analytics";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { useMemo } from "react";
import Panel from "./Panel";
import RankedList from "./RankedList";

const osLabels: Record<string, string> = {
  WINDOWS: "Windows",
  ANDROID: "Android",
  LINUX: "Linux",
  IOS: "iOS",
  MACOS: "macOS",
  OTHER: "Other",
};

export default function OperatingSystemsList() {
  const { data, isLoading, error } = useVisitorsByOsQuery();

  const items = useMemo(
    () =>
      [...(data ?? [])]
        .sort((a, b) => b.total - a.total)
        .map((item) => ({
          label: osLabels[item.os] ?? item.os,
          value: item.total,
        })),
    [data],
  );

  return (
    <Panel title="Operating systems" subtitle="Visitors by OS">
      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress size={24} />
        </Box>
      ) : error ? (
        <Alert severity="error">{error.message}</Alert>
      ) : (
        <RankedList items={items} />
      )}
    </Panel>
  );
}