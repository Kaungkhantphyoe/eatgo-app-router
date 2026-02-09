import OrderAppHeader from "@/components/OrderAppHeader";
import {
  getCompanyByTableId,
  getMenuCategoriesByTableId,
} from "@/libs/actions";
import { Box } from "@mui/material";

interface Prop {
  searchParams: {
    tableId: string;
  };
}

export default async function OrderApp({ searchParams }: Prop) {
  const resolvedSearchParams = await searchParams;
  const tableId = resolvedSearchParams.tableId;
  const company = await getCompanyByTableId(tableId);
  const menuCategories = await getMenuCategoriesByTableId(tableId);
  // console.log(menuCategories);
  if (!company) return null;
  return (
    <Box>
      {" "}
      <OrderAppHeader company={company} />
    </Box>
  );
}
