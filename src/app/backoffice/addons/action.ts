"use server";

import { prisma } from "@/libs/prisma";
import { redirect } from "next/navigation";
import * as z from "zod";

const FromSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  price: z.number(),
  isAvailable: z.boolean(),
});

const CreateAddonValidate = FromSchema.omit({
  id: true,
});

const DeleteAddonValidate = FromSchema.omit({
  name: true,
  price: true,
  isAvailable: true,
});
export async function getAddon(id: number) {
  const addon = await prisma.addons.findFirst({
    where: { id: Number(id) },
  });
  if (!addon) return redirect("/backoffice/addons");
  return addon;
}

export async function createAddon(formData: FormData) {
  const { name, price, isAvailable } = CreateAddonValidate.parse({
    name: formData.get("name"),
    price: Number(formData.get("price")),
    isAvailable: Boolean(formData.get("isAvailable")),
  });
  const addonCategoryIds = formData
    .getAll("addonCategories")
    .map((item) => Number(item));
  const addon = await prisma.addons.create({
    data: {
      name,
      price: Number(price),
      isAvailable: Boolean(isAvailable),
      addonCategoryId: Number(addonCategoryIds),
    },
  });
  redirect("/backoffice/addons");
}

export async function updateAddon(formData: FormData) {
  const { id, name, price, isAvailable } = FromSchema.parse({
    id: Number(formData.get("id")),
    name: formData.get("name"),
    price: Number(formData.get("price")),
    isAvailable: Boolean(formData.get("isAvailable")),
  });
  const addonCategoryIds = formData
    .getAll("addonCategories")
    .map((item) => Number(item));
  await prisma.addons.update({
    data: {
      name,
      price: Number(price),
      isAvailable,
      addonCategoryId: Number(addonCategoryIds),
    },
    where: { id: Number(id) },
  });
  redirect("/backoffice/addons");
}

export async function deleteAddon(formData: FormData) {
  const { id } = DeleteAddonValidate.parse({
    id: Number(formData.get("id")),
  });
  await prisma.addons.update({
    data: { isArchived: true },
    where: { id: Number(id) },
  });
  redirect("/backoffice/addons");
}
