import { prisma } from "@/libs/prisma";
import { error } from "console";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const menuCategories = await prisma.menuCategories.findMany({
    orderBy: { id: "asc" },
  });
  return NextResponse.json({ menuCategories }, { status: 200 });
}

export async function POST(req: Request) {
  const menuCategory = await req.json();
  const isValid = menuCategory.name;
  if (!isValid)
    return NextResponse.json({ error: "Bad Request" }, { status: 400 });
  await prisma.menuCategories.create({
    data: {
      name: menuCategory.name,
    },
  });
  return NextResponse.json(null, { status: 200 });
}

export async function PUT(req: Request) {
  const menuCategory = await req.json();
  const { id, name } = menuCategory;

  const isValid = name;
  if (!isValid)
    return NextResponse.json({ error: "Bad Request" }, { status: 400 });
  await prisma.menuCategories.update({
    data: { name },
    where: { id },
  });

  return NextResponse.json(null, { status: 200 });
}
