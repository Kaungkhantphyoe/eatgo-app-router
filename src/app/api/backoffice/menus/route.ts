import { prisma } from "@/libs/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const menus = await prisma.menus.findMany({
    orderBy: { id: "asc" },
  });
  return NextResponse.json({ menus }, { status: 200 });
}

export async function POST(req: Request) {
  const menu = await req.json();
  const { name, price, isAvailable, menuCategoryIds } = menu;
  const isValid = name && menuCategoryIds.length > 0;
  if (!isValid)
    return NextResponse.json({ error: "Bad Request" }, { status: 400 });
  const createdMenu = await prisma.menus.create({
    data: {
      name: name,
      price: price,
      isAvailable: isAvailable,
    },
  });
  const data = menuCategoryIds.map((menuCategoryId: number) => ({
    menuId: createdMenu.id,
    menuCategoryId,
  }));
  await prisma.menuCategoriesMenus.createMany({
    data,
  });
  return NextResponse.json(null, { status: 200 });
}

export async function PUT(req: Request) {
  const menu = await req.json();
  const { id, name, price, isAvailable, menuCategoryIds, menuCategoriesMenus } =
    menu;
  const isValid = name;
  if (!isValid)
    return NextResponse.json({ error: "Bad Request" }, { status: 400 });
  await prisma.menus.update({
    data: { name, price, isAvailable },
    where: { id },
  });
  const menuCategoriesMenu = await prisma.menuCategoriesMenus.findMany({
    where: { menuId: id },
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
    await prisma.menuCategoriesMenus.deleteMany({ where: { menuId: id } });
    const data = menuCategoryIds.map((menuCategoryId: number) => ({
      menuId: id,
      menuCategoryId,
    }));
    await prisma.menuCategoriesMenus.createMany({ data });
  }
  return NextResponse.json(null, { status: 200 });
}
