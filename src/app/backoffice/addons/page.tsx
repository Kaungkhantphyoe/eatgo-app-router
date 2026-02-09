import ItemCard from "@/components/ItemCard";
import EggIcon from "@mui/icons-material/Egg";
import { Box, Button } from "@mui/material";
import Link from "next/link";
import ClassIcon from "@mui/icons-material/Class";

import { getCompanyAddons } from "@/libs/actions";
import TableCard from "@/components/TableCard";

export default async function AddonsPage() {
  const addons = await getCompanyAddons();

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Link href={"/backoffice/addons/new"}>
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
            Create Addon
          </Button>
        </Link>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap" }}>
        {addons.map((addon) => (
          <Box
            key={addon.id}
            sx={{
              mt: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <TableCard
              icon={<EggIcon fontSize="large" />}
              title={addon.name}
              href={`/backoffice/addons/${addon.id}`}
              isAvailable
            />
          </Box>
        ))}
      </Box>
    </>
  );
}
