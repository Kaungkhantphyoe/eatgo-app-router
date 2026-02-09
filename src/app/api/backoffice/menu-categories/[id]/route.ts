import { prisma } from "@/libs/prisma";
import { NextResponse } from "next/server";

interface Prop {
  params: Promise<{ id: string }>;
}

export async function GET(req: Request, { params }: Prop) {
  const { id } = await params;
  const menuCategory = await prisma.menuCategories.findFirst({
    where: { id: Number(id) },
  });
  if (!menuCategory)
    return NextResponse.json({ error: "Bad Request" }, { status: 400 });

  return NextResponse.json({ menuCategory }, { status: 200 });
}

export async function DELETE(req: Request, { params }: Prop) {
  const { id } = await params;
  await prisma.menuCategoriesMenus.deleteMany({
    where: { menuCategoryId: Number(id) },
  });
  await prisma.menuCategories.update({
    data: { isArchived: true },
    where: { id: Number(id) },
  });
  return NextResponse.json(null, { status: 200 });
}
