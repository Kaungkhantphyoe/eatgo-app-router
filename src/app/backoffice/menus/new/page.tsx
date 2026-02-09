import { getCompanyMenuCategories } from "@/libs/actions";
import { NewMenuForm } from "./NewMenuForm";

export default async function NewMenu() {
  const menuCategories = await getCompanyMenuCategories();

  return (
    <>
      <NewMenuForm menuCategories={menuCategories} />;
    </>
  );
}
