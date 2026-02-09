import ItemCard from "@/components/ItemCard";
import { Box, Button } from "@mui/material";
import Link from "next/link";
import TableBarIcon from "@mui/icons-material/TableBar";
import { getSelectedLocationTables } from "@/libs/actions";
import TableCard from "@/components/TableCard";

export default async function TablesPage() {
  const tables = await getSelectedLocationTables();

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Link href={"/backoffice/tables/new"}>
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
            Create Table
          </Button>
        </Link>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap" }}>
        {tables.map((table) => (
          <Box
            key={table.id}
            sx={{
              mt: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <TableCard
              icon={<TableBarIcon fontSize="large" />}
              title={table.name}
              href={`/backoffice/tables/${table.id}`}
              isAvailable
            />
          </Box>
        ))}
      </Box>
    </>
  );
}
