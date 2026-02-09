"use server";

import { getServerSession, User } from "next-auth";
import { prisma } from "./prisma";
import { createQrCodeImageUrl } from "@/app/backoffice/tables/action";

export async function getUser(email: string) {
  return await prisma.users.findFirst({ where: { email } });
}

export async function createDefaultData(nextUser: User) {
  const { name, email } = nextUser;

  const company = await prisma.company.create({
    data: { name: "Default Company" },
  });

  const user = await prisma.users.create({
    data: {
      name: String(name),
      email: String(email),
      companyId: company.id,
    },
  });

  const menuCategory = await prisma.menuCategories.create({
    data: {
      name: "Default Menu Category",
      companyId: company.id,
    },
  });

  const menu = await prisma.menus.create({
    data: { name: "Default Menu" },
  });

  await prisma.menuCategoriesMenus.create({
    data: {
      menuId: menu.id,
      menuCategoryId: menuCategory.id,
    },
  });

  const addonCategory = await prisma.addonCategories.create({
    data: {
      name: "Default Addon Category",
    },
  });

  await prisma.menusAddonCategories.create({
    data: {
      menuId: menu.id,
      addonCategoryId: addonCategory.id,
    },
  });

  const addonNames = ["Default Addon 1", "Default Addon 2", "Default Addon 3"];
  const data = addonNames.map((addonName) => ({
    name: addonName,
    addonCategoryId: addonCategory.id,
    price: 0,
  }));
  await prisma.addons.createMany({ data });

  const location = await prisma.locations.create({
    data: {
      name: "Default Location",
      companyId: company.id,
    },
  });
  await prisma.selectedLocations.create({
    data: {
      userId: user.id,
      locationId: location.id,
    },
  });
  const table = await prisma.tables.create({
    data: {
      name: "Default Table",
      locationId: location.id,
      qrCodeImageUrl: "",
    },
  });
  const qrCodeImageUrl = await createQrCodeImageUrl(table);
  await prisma.tables.update({
    data: { ...table, qrCodeImageUrl },
    where: { id: table.id },
  });
}

export async function getCompanyId() {
  const session = await getServerSession();
  const dbuser = await prisma.users.findFirst({
    where: { email: session?.user?.email || "" },
  });

  const company = await prisma.company.findFirst({
    where: { id: dbuser?.companyId },
  });

  return company?.id;
}

export async function getDbUserId() {
  const session = await getServerSession();
  const dbuser = await prisma.users.findFirst({
    where: { email: session?.user?.email || "" },
  });

  return dbuser?.id;
}

export async function getCompanyMenuCategories() {
  const companyId = await getCompanyId();
  return await prisma.menuCategories.findMany({
    orderBy: { id: "asc" },
    where: { companyId, isArchived: false },
    include: { disabledLocationsMenuCategories: true },
  });
}

export async function getCompanyMenus() {
  const menuCategories = await getCompanyMenuCategories();
  console.log("MeuuCategory", menuCategories);
  const menuCategoryIds = menuCategories.map((menuCategory) => menuCategory.id);
  const menuCategoriesMenus = await prisma.menuCategoriesMenus.findMany({
    where: { menuCategoryId: { in: menuCategoryIds }, isArchived: false },
  });
  console.log("menuCategoriesMenus", menuCategoriesMenus);
  const menuIds = menuCategoriesMenus.map((item) => item.menuId);
  console.log("Meun Id", menuIds);
  const menu = await prisma.menus.findMany({
    orderBy: { id: "asc" },
    where: { id: { in: menuIds }, isArchived: false },
    include: { disabledLocationsMenus: true },
  });
  console.log("Menu ", menu);
  return menu;
}

export async function getCompanyAddonCategories() {
  const menus = await getCompanyMenus();
  const menuIds = menus.map((menu) => menu.id);
  const menusAddonCategories = await prisma.menusAddonCategories.findMany({
    where: { menuId: { in: menuIds }, isArchived: false },
  });
  const addonCategoryIds = menusAddonCategories.map(
    (item) => item.addonCategoryId,
  );
  return await prisma.addonCategories.findMany({
    orderBy: { id: "asc" },
    where: { id: { in: addonCategoryIds } },
  });
}

export async function getCompanyAddons() {
  const addonCategories = await getCompanyAddonCategories();
  const addonCategoryIds = addonCategories.map(
    (addonCategory) => addonCategory.id,
  );
  return await prisma.addons.findMany({
    orderBy: { id: "asc" },
    where: { addonCategoryId: { in: addonCategoryIds }, isArchived: false },
  });
}

export async function getCompanyLocations() {
  return await prisma.locations.findMany({
    orderBy: { id: "asc" },
    where: { companyId: await getCompanyId(), isArchived: false },
    include: { selectedLocations: true },
  });
}

export async function getSelectedLocation() {
  return await prisma.selectedLocations.findFirst({
    where: { userId: await getDbUserId() },
    include: { location: true },
  });
}

export async function getSelectedLocationTables() {
  const selectedLocationId = (await getSelectedLocation())?.locationId;
  return prisma.tables.findMany({
    orderBy: { id: "asc" },
    where: { locationId: selectedLocationId, isArchived: false },
  });
}

export async function getCompanyByTableId(tableId: string) {
  const table = await prisma.tables.findFirst({
    where: { id: Number(tableId) },
  });
  const location = await prisma.locations.findFirst({
    where: { id: table?.locationId },
  });
  return await prisma.company.findFirst({ where: { id: location?.companyId } });
}

export async function getMenuCategoriesByTableId(tableId: string) {
  const company = await getCompanyByTableId(tableId);
  const menuCategories = await prisma.menuCategories.findMany({
    where: { companyId: company?.id, isArchived: false },
  });
  const table = await prisma.tables.findFirst({
    where: { id: Number(tableId) },
  });
  const location = await prisma.locations.findFirst({
    where: { id: table?.locationId },
  });
  const disabledLocationsMenuCategories =
    await prisma.disabledLocationsMenuCategories.findMany({
      where: { locationId: location?.id },
    });
  const disabledLocationsMenuCategoryIds = disabledLocationsMenuCategories.map(
    (item) => item.menuCateoryId,
  );
  return menuCategories.filter(
    (item) => !disabledLocationsMenuCategoryIds.includes(item.id),
  );
  console.log(menuCategories);
  console.log(disabledLocationsMenuCategories);
}
