import { getSelectedLocation } from "@/libs/actions";
import { Box, Paper, Typography } from "@mui/material";
import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  title: string;
  href: string;
  isAvailable?: boolean;
  subtitle?: string;
  menuCategory?: any;
}

const ItemCard = async ({
  icon,
  title,
  href,
  subtitle,
  menuCategory,
}: Props) => {
  const selectedLocation = await getSelectedLocation();
  const disabledLocationMenuCategories =
    menuCategory.disabledLocationsMenuCategories[0];
  const isAvailable =
    disabledLocationMenuCategories &&
    disabledLocationMenuCategories.locationId === selectedLocation?.locationId
      ? false
      : true;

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
        <Box sx={{ mt: 2, width: "100%", textAlign: "center" }}>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: "bold",
              p: 0.5,
              borderRadius: 2,
              border: "1px solid",
              borderColor: isAvailable ? "#2e7d32" : "#d32f2f",
              color: isAvailable ? "#2e7d32" : "#d32f2f",
              bgcolor: isAvailable ? "#f1f8e9" : "#fdecea",
              display: "inline-block",
              px: 1.5,
              ml: 5,
              mt: 1,
            }}
          >
            {isAvailable ? "Available" : "Not Available"}
          </Typography>
        </Box>
      </Paper>
    </Link>
  );
};

export default ItemCard;

{
  /* 
   <Box sx={{ mt: 2, width: "100%", textAlign: "center" }}>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: "bold",
              p: 0.5,
              borderRadius: 2,
              border: "1px solid",
              borderColor: isAvailable ? "#2e7d32" : "#d32f2f",
              color: isAvailable ? "#2e7d32" : "#d32f2f",
              bgcolor: isAvailable ? "#f1f8e9" : "#fdecea",
              display: "inline-block",
              px: 1.5,
              ml: 5,
              mt: 1,
            }}
          >
            {isAvailable ? "Available" : "Not Available"}
          </Typography>
        </Box>
  */
}
