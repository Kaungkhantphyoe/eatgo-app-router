"use server";

import { getCompanyId, getSelectedLocation } from "@/libs/actions";
import { prisma } from "@/libs/prisma";
import { redirect } from "next/navigation";
import * as z from "zod";

const FromSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  isAvailable: z.boolean(),
});

const CreateMenuCategoryValidate = FromSchema.omit({
  id: true,
  isAvailable: true,
});

const DeleteMenuCategoryValidate = FromSchema.omit({
  name: true,
  isAvailable: true,
});

export async function getMenuCategory(id: number) {
  const menuCategory = await prisma.menuCategories.findFirst({
    where: { id: Number(id) },
    include: {
      menuCategoriesMenus: true,
      disabledLocationsMenuCategories: true,
    },
  });
  if (!menuCategory) return redirect("/backoffice/menus");
  return menuCategory;
}

export async function createMenuCategory(formData: FormData) {
  try {
    const { name } = CreateMenuCategoryValidate.parse({
      name: formData.get("name"),
    });
    const companyId = (await getCompanyId()) as number;
    await prisma.menuCategories.create({ data: { name, companyId } });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: "Required Missing Fields" };
    }
    return { error: "Something Went Worng! Please conatct our Support" };
  }
  redirect("/backoffice/menu-categories");
}

export async function updateMenuCategory(formData: FormData) {
  const { id, name, isAvailable } = FromSchema.parse({
    id: Number(formData.get("id")),
    name: formData.get("name"),
    isAvailable: Boolean(formData.get("isAvailable")),
  });
  await prisma.menuCategories.update({
    data: { name },
    where: { id: Number(id) },
  });
  if (!isAvailable) {
    const selectedLocationId = (await getSelectedLocation())?.locationId;
    await prisma.disabledLocationsMenuCategories.create({
      data: {
        menuCateoryId: Number(id),
        locationId: Number(selectedLocationId),
      },
    });
  } else {
    await prisma.disabledLocationsMenuCategories.deleteMany({
      where: { menuCateoryId: Number(id) },
    });
    {
      /* 
     const disabledLocationsMenuCategories =
      await prisma.disabledLocationsMenuCategories.findFirst({
        where: { menuCateoryId: Number(id) },
      });
       await prisma.disabledLocationsMenuCategories.deleteMany({
      where: { id: disabledLocationsMenuCategories?.id },
    });
      
      */
    }
  }
  redirect("/backoffice/menu-categories");
}

export async function deleteMenuCategory(formData: FormData) {
  const { id } = DeleteMenuCategoryValidate.parse({
    id: Number(formData.get("id")),
  });
  await prisma.menuCategories.update({
    data: { isArchived: true },
    where: { id: Number(id) },
  });
  redirect("/backoffice/menu-categories");
}
