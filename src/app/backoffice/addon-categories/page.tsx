import ItemCard from "@/components/ItemCard";
import { Box, Button } from "@mui/material";
import Link from "next/link";
import ClassIcon from "@mui/icons-material/Class";
import { getCompanyAddonCategories } from "@/libs/actions";
import TableCard from "@/components/TableCard";

export default async function AddonCategoriesPage() {
  const addonCategories = await getCompanyAddonCategories();

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Link href={"/backoffice/addon-categories/new"}>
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
            Create Addon Category{" "}
          </Button>
        </Link>
      </Box>
      <Box sx={{ display: "flex" }}>
        {addonCategories.map((addonCategory) => (
          <Box
            key={addonCategory.id}
            sx={{
              mt: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <TableCard
              icon={<ClassIcon fontSize="large" />}
              title={addonCategory.name}
              href={`/backoffice/addon-categories/${addonCategory.id}`}
              isAvailable
            />
          </Box>
        ))}
      </Box>
    </>
  );
}
