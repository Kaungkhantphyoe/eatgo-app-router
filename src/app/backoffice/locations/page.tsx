import ItemCard from "@/components/ItemCard";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Box, Button } from "@mui/material";
import Link from "next/link";
import { getCompanyLocations } from "../../../libs/actions";
import LocationCheck from "@/components/LocationCheck";

export default async function LoctionsPage() {
  const locations = await getCompanyLocations();

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Link href={"/backoffice/locations/new"}>
          <Button
            variant="contained"
            sx={{
              bgcolor: "#1D3557",
              width: "fit-content",
              mt: 2,
              "&:hover": { bgcolor: "#2d4466" },
            }}
          >
            {" "}
            Create Location
          </Button>
        </Link>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap" }}>
        {locations.map((location) => (
          <Box
            key={location.id}
            sx={{
              mt: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <LocationCheck
              icon={<LocationOnIcon fontSize="large" />}
              title={location.name}
              href={`/backoffice/locations/${location.id}`}
              location={location}
            />
          </Box>
        ))}
      </Box>
    </>
  );
}
