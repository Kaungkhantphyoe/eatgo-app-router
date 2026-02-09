import { getMenu } from "../action";
import { getCompanyMenuCategories } from "@/libs/actions";
import { UpdateMenuForm } from "./UpdateMenuForm";

interface Prop {
  params: Promise<{ id: string }>;
}

export default async function UpdateMenu({ params }: Prop) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const menu = await getMenu(Number(id));
  const isAvailable = menu.disabledLocationsMenus.find(
    (item) => item.menuId === Number(id),
  )
    ? false
    : true;
  const selected = menu?.menuCategoriesMenus.map((item) => item.menuCategoryId);
  const menuCategories = await getCompanyMenuCategories();

  if (!menu) return null;
  return (
    <>
      <UpdateMenuForm
        menu={menu}
        menuCategories={menuCategories}
        isAvailable={isAvailable}
        selected={selected}
      />
    </>
  );
}
