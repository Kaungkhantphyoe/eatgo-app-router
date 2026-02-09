import { Box, Typography } from "@mui/material";
import { Company } from "@prisma/client";
import Image from "next/image";

interface Props {
  company: Company;
}

export default function OrderAppHeader({ company }: Props) {
  return (
    <Box sx={{ position: "relative" }}>
      {/* Mobile View Header */}
      <Box
        sx={{
          bgcolor: "#1B9C85",
          height: 60,
          px: 2,
          display: { xs: "flex", md: "none" },
          justifyContent: "space-between",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",
            color: "#F1FAEE",
          }}
        >
          {company?.name}
        </Typography>
      </Box>

      {/* Desktop View Header (Image & Overlay Text) */}
      <Box
        sx={{
          width: "100vw",
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Image
          src="/order-app-header.svg"
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: "100%", height: "auto" }}
          alt="header-image"
        />

        <Box sx={{ position: "absolute" }}>
          <Box sx={{ textAlign: "center" }}>
            <Typography
              sx={{
                fontWeight: "bold",
                color: "#F1FAEE",
                // ဒုတိယပုံထဲက အတိအကျတန်ဖိုးများ
                mt: { xs: 1, md: 2, lg: 4, xl: 10 },
                fontSize: { sm: 25, md: 30, lg: 40 },
              }}
            >
              {company?.name}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
