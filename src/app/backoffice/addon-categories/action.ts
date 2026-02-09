"use server";

import { prisma } from "@/libs/prisma";
import { redirect } from "next/navigation";
import * as z from "zod";

const FromSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  isRequired: z.boolean(),
});

const CreateAddonCategoryValidate = FromSchema.omit({
  id: true,
  isRequired: true,
});

const DeleteAddonCategoryValidate = FromSchema.omit({
  name: true,
  isRequired: true,
});

export async function getAddonCategory(id: number) {
  const addonCategory = await prisma.addonCategories.findFirst({
    where: { id: Number(id) },
    include: {
      menusAddonCategories: true,
    },
  });
  if (!addonCategory) return redirect("/backoffice/addon-categories");
  return addonCategory;
}

export async function createAddonCategory(formData: FormData) {
  const { name } = CreateAddonCategoryValidate.parse({
    name: formData.get("name"),
  });
  const isRequired = formData.get("isRequired") ? true : false;
  const menuIds = formData.getAll("menus").map((item) => Number(item));
  const addonCategory = await prisma.addonCategories.create({
    data: {
      name,
      isrequired: Boolean(isRequired),
    },
  });
  const data = menuIds.map((menuId) => ({
    addonCategoryId: addonCategory.id,
    menuId,
  }));
  await prisma.menusAddonCategories.createMany({ data });
  redirect("/backoffice/addon-categories");
}

export async function updateAddonCategory(formData: FormData) {
  const { id, name, isRequired } = FromSchema.parse({
    id: Number(formData.get("id")),
    name: formData.get("name"),
    isRequired: Boolean(formData.get("isRequired")),
  });
  const menuIds = formData.getAll("menus").map((item) => Number(item));
  const addonCategory = await prisma.addonCategories.update({
    data: { name, isrequired: Boolean(isRequired) },
    where: { id: Number(id) },
  });
  const menuAddonCategories = await prisma.menusAddonCategories.findMany({
    where: { addonCategoryId: addonCategory.id },
  });
  const menuAddonCategoryIds = menuAddonCategories.map(
    (item) => item.addonCategoryId,
  );
  const isSame =
    menuIds.length === menuAddonCategoryIds.length &&
    menuIds.every((itemId: number) => menuAddonCategoryIds.includes(itemId));
  if (!isSame) {
    await prisma.menusAddonCategories.deleteMany({
      where: { addonCategoryId: addonCategory.id },
    });
    const data = menuIds.map((menuId) => ({
      addonCategoryId: addonCategory.id,
      menuId,
    }));
    await prisma.menusAddonCategories.createMany({ data });
  }
  redirect("/backoffice/addon-categories");
}

export async function deleteAddonCategory(formData: FormData) {
  const { id } = DeleteAddonCategoryValidate.parse({
    id: Number(formData.get("id")),
  });
  await prisma.menusAddonCategories.deleteMany({
    where: { addonCategoryId: Number(id) },
  });
  await prisma.addonCategories.update({
    data: { isArchived: true },
    where: { id: Number(id) },
  });

  redirect("/backoffice/addon-categories");
}
