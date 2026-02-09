import { prisma } from "@/libs/prisma";
import { NextResponse } from "next/server";

interface Prop {
  params: Promise<{ id: string }>;
}

export async function GET(req: Request, { params }: Prop) {
  const { id } = await params;
  const menu = await prisma.menus.findFirst({
    where: { id: Number(id) },
    include: {
      menuCategoriesMenus: true,
    },
  });
  if (!menu)
    return NextResponse.json({ error: "Bad Request" }, { status: 400 });

  return NextResponse.json({ menu }, { status: 200 });
}

export async function DELETE(req: Request, { params }: Prop) {
  const { id } = await params;
  await prisma.menuCategoriesMenus.deleteMany({
    where: { menuId: Number(id) },
  });
  await prisma.menus.update({
    data: { isArchived: true },
    where: { id: Number(id) },
  });
  return NextResponse.json(null, { status: 200 });
}
