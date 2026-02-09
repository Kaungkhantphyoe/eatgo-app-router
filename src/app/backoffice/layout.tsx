import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/Topbar";
import Box from "@mui/material/Box";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

interface Prop {
  children: ReactNode;
}

export default function BackofficeLayout({ children }: Prop) {
  return (
    <Box sx={{ mt: 0 }}>
      <TopBar />
      <Box sx={{ display: "flex" }}>
        <Sidebar />
        <Box sx={{ p: 2, width: "100%" }}> {children}</Box>
      </Box>
      <Toaster position="bottom-right" />
    </Box>
  );
}
