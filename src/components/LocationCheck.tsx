import { getSelectedLocation } from "@/libs/actions";
import { prisma } from "@/libs/prisma";
import { Box, Paper, Typography } from "@mui/material";
import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  title: string;
  href: string;
  isAvailable?: boolean;
  subtitle?: string;
  location: any;
}

const LocationCheck = async ({
  icon,
  title,
  href,
  subtitle,
  location,
}: Props) => {
  const selectedLocation = await getSelectedLocation();
  const includeLocation = location.selectedLocations[0];
  const isAvailable =
    includeLocation &&
    includeLocation.locationId === selectedLocation?.locationId
      ? true
      : false;
  return (
    <Link href={href} style={{ textDecoration: "none", color: "#000000" }}>
      <Paper
        elevation={2}
        sx={{
          width: 170,
          height: 170,
          p: 2,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          m: 2,
          opacity: isAvailable ? 1 : 0.4,
          transition: "transform 0.3s, box-shadow 0.3s",
          cursor: "pointer",
          "&:hover": {
            transform: "scale(1.02)",
            boxShadow: 6,
          },
        }}
      >
        {icon}
        <Typography sx={{ fontWeight: "500", mt: 1 }}>{title}</Typography>
        {subtitle && <Typography sx={{ fontSize: 14 }}>{subtitle}</Typography>}
      </Paper>
    </Link>
  );
};

export default LocationCheck;
