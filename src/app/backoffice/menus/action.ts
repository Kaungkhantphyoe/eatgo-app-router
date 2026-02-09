"use server";

import { getSelectedLocation } from "@/libs/actions";
import { prisma } from "@/libs/prisma";
import { put } from "@vercel/blob";

import { redirect } from "next/navigation";
import * as z from "zod";

const FromSchema = z.object({
  id: z.number({ message: "Required field id is missing" }),
  name: z
    .string()
    .min(3, { message: "Menu name must be at least 3 characters long." }),
  price: z.number({ message: "Price must be a number" }),
  isAvailable: z.boolean(),
  imageUrl: z.string({ message: "Please image Upload" }),
  menuCategoryIds: z
    .array(z.number())
    .min(1, { message: " Required menu category ids is missing" }),
});

const CreateMenuValidate = FromSchema.omit({
  id: true,
  isAvailable: true,
});

const UpdateMenuValidate = FromSchema.omit({
  imageUrl: true,
  isAvailable: true,
  menuCategoryIds: true,
});

const DeleteMenuValidate = FromSchema.omit({
  name: true,
  price: true,
  imageUrl: true,
  isAvailable: true,
  menuCategoryIds: true,
});

export async function getMenu(id: number) {
  const menu = await prisma.menus.findFirst({
    where: { id: Number(id) },
    include: {
      menuCategoriesMenus: true,
      disabledLocationsMenus: true,
    },
  });
  if (!menu) return redirect("/backoffice/menus");
  return menu;
}

export async function createMenu(formData: FormData) {
  try {
    const { name, price, imageUrl, menuCategoryIds } = CreateMenuValidate.parse(
      {
        name: formData.get("name"),
        price: Number(formData.get("price")),
        menuCategoryIds: formData
          .getAll("menuCategories")
          .map((item) => Number(item)),
        imageUrl:
          formData.get("imageUrl") ||
          "https://y3khuhw79dd2ngzg.public.blob.vercel-storage.com/eat-go/menus/restaurant.png",
      },
    );
    const menu = await prisma.menus.create({
      data: {
        name,
        price,
        imageUrl,
      },
    });
    const data = menuCategoryIds.map((menuCategoryId) => ({
      menuId: menu.id,
      menuCategoryId,
    }));
    await prisma.menuCategoriesMenus.createMany({
      data,
    });
    {
      /*  if (file.size) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const { url } = await put(
        `eat-go/menus/${new Date().getTime()}-${file.name}`,
        buffer,
        {
          access: "public",
        },
      );
      await prisma.menus.update({
        data: { ...menu, imgeUrl: url },
        where: { id: menu.id },
      });
    }*/
    }
  } catch (err) {
    if (err instanceof z.ZodError) {
      // const errorMessage = err.issues.map((item) => item.message).join(",");

      return { errors: err.issues };
    }
    return {
      errors: [
        {
          message: "Something Went Worng! Please conatct our Support",
        },
      ],
    };
  }
}

export async function updateMenu(formData: FormData) {
  try {
    const { id, name, price } = UpdateMenuValidate.parse({
      id: Number(formData.get("id")),
      name: formData.get("name"),
      price: Number(formData.get("price")),
    });
    const isAvailable = Boolean(formData.get("isAvailable"));
    const imageUrl = formData.get("imageUrl") as string;
    const menuCategoryIds = formData
      .getAll("menuCategories")
      .map((item) => Number(item));
    const menu = await prisma.menus.findFirst({ where: { id } });
    await prisma.menus.update({
      data: {
        name,
        price: Number(price),
        imageUrl: imageUrl ? imageUrl : menu?.imageUrl,
      },
      where: { id: Number(id) },
    });

    const menuCategoriesMenu = await prisma.menuCategoriesMenus.findMany({
      where: { menuId: Number(id) },
    });
    const menuCategoryMenuIds = menuCategoriesMenu.map(
      (item) => item.menuCategoryId,
    );
    const isSame =
      menuCategoryIds.length === menuCategoryMenuIds.length &&
      menuCategoryIds.every((itemId: number) =>
        menuCategoryMenuIds.includes(itemId),
      );
    if (!isSame) {
      await prisma.menuCategoriesMenus.deleteMany({
        where: { menuId: Number(id) },
      });
      const data = menuCategoryIds.map((menuCategoryId: number) => ({
        menuId: Number(id),
        menuCategoryId,
      }));
      await prisma.menuCategoriesMenus.createMany({ data });
    }
    if (!isAvailable) {
      const selectedLocationId = (await getSelectedLocation())?.locationId;
      await prisma.disabledLocationsMenus.create({
        data: {
          menuId: Number(id),
          locationId: Number(selectedLocationId),
        },
      });
    } else {
      const disabledLocationsMenus =
        await prisma.disabledLocationsMenus.findFirst({
          where: { menuId: Number(id) },
        });
      await prisma.disabledLocationsMenus.deleteMany({
        where: { id: disabledLocationsMenus?.id },
      });
    }
  } catch (err) {
    if (err instanceof z.ZodError) {
      // const errorMessage = err.issues.map((item) => item.message).join(",");

      return { errors: err.issues };
    }
    return {
      errors: [
        {
          message: "Something Went Worng! Please conatct our Support",
        },
      ],
    };
  }
}

export async function deleteMenu(formData: FormData) {
  const id = formData.get("id");

  await prisma.menuCategoriesMenus.updateMany({
    data: { isArchived: true },
    where: { menuId: Number(id) },
  });
  await prisma.menusAddonCategories.updateMany({
    data: { isArchived: true },
    where: { menuId: Number(id) },
  });
  await prisma.menus.update({
    data: { isArchived: true },
    where: { id: Number(id) },
  });

  redirect("/backoffice/menus");
}

{
  /* 
    try {
    const { name, price } = CreateMenuValidate.parse({
      name: formData.get("name"),
      price: Number(formData.get("price")),
    });
    const file = formData.get("file") as File;
    const menuCategoryIds = formData
      .getAll("menuCategories")
      .map((item) => Number(item));
    const menu = await prisma.menus.create({
      data: {
        name,
        price: Number(price),
        imgeUrl: "",
      },
    });
    const data = menuCategoryIds.map((menuCategoryId) => ({
      menuId: menu.id,
      menuCategoryId,
    }));
    await prisma.menuCategoriesMenus.createMany({
      data,
    });
    if (file.size) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const { url } = await put(
        `eat-go/menus/${new Date().getTime()}-${file.name}`,
        buffer,
        {
          access: "public",
        },
      );
      await prisma.menus.update({
        data: { ...menu, imgeUrl: url },
        where: { id: menu.id },
      });
    }
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: "Required Missing Fields" };
    }
    return { error: "Something Went Worng! Please conatct our Support" };
  }*/
}
