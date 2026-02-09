import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Button,
} from "@mui/material";

import Link from "next/link";
import { getSelectedLocation } from "@/libs/actions";

interface Prop {
  menu: any;
}

export async function MenuCard({ menu }: Prop) {
  const selectedLocation = await getSelectedLocation();
  const { id, name, price } = menu;
  const disabledLocationMenus = menu.disabledLocationsMenus[0];
  const isAvailable =
    disabledLocationMenus &&
    disabledLocationMenus.locationId === selectedLocation?.locationId
      ? false
      : true;
  const menuImageUrl = menu.imageUrl
    ? menu.imageUrl
    : "https://y3khuhw79dd2ngzg.public.blob.vercel-storage.com/eat-go/menus/restaurant.png";
  return (
    <Box>
      <Link href={`/backoffice/menus/${id}`} style={{ textDecoration: "none" }}>
        <Card
          sx={{
            width: 200,
            p: 1,
            mt: 5,
            borderRadius: 3,
            transition:
              "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
            "&:hover": {
              transform: "translateY(-10px)",
              boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
              cursor: "pointer",
            },
          }}
        >
          <CardMedia
            component="img"
            height="150"
            image={menuImageUrl}
            alt={name}
          />
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {name}
            </Typography>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}
            >
              <Typography color="primary">{price} Ks</Typography>
              <Typography color={isAvailable ? "green" : "error"}>
                {isAvailable ? "Available" : "Sold Out"}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Link>
    </Box>
  );
}
