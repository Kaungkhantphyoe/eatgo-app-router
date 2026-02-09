import Box from "@mui/material/Box";
import { ReactNode } from "react";
import { TopBar } from "./Topbar";
import { Sidebar } from "./Sidebar";

interface Prop {
  children: ReactNode;
}

export function BackofficeLayout({ children }: Prop) {
  return (
    <Box sx={{ mt: 0 }}>
      <TopBar />
      <Box sx={{ display: "flex" }}>
        <Sidebar />
        <Box sx={{ p: 2, width: "100%" }}> {children}</Box>
      </Box>
    </Box>
  );
}
