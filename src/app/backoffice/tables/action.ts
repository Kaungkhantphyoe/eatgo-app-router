"use server";

import Qrcode from "qrcode";
import { prisma } from "@/libs/prisma";
import { redirect } from "next/navigation";
import { config } from "@/config/config";
import { put } from "@vercel/blob";
import { getSelectedLocation } from "@/libs/actions";
import { Tables } from "@prisma/client";
import * as z from "zod";

const FromSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
});

const CreateTableValidate = FromSchema.omit({
  id: true,
});

const DeleteTableValidate = FromSchema.omit({
  name: true,
});

export async function getTable(id: number) {
  const table = await prisma.tables.findFirst({
    where: { id: Number(id) },
  });
  if (!table) return redirect("/backoffice/tables");
  return table;
}

export async function createTable(formData: FormData) {
  const { name } = CreateTableValidate.parse({
    name: formData.get("name"),
  });
  const table = await prisma.tables.create({
    data: {
      name,
      locationId: (await getSelectedLocation())?.locationId as number,
      qrCodeImageUrl: "",
    },
  });

  await prisma.tables.update({
    data: { ...table, qrCodeImageUrl: await createQrCodeImageUrl(table) },
    where: { id: table.id },
  });
  redirect("/backoffice/tables");
}

export async function updateTable(formData: FormData) {
  const { id, name } = FromSchema.parse({
    id: Number(formData.get("id")),
    name: formData.get("name"),
  });
  await prisma.tables.update({
    data: {
      name,
    },
    where: { id: Number(id) },
  });
  redirect("/backoffice/tables");
}

export async function deleteTable(formData: FormData) {
  const { id } = DeleteTableValidate.parse({
    id: Number(formData.get("id")),
  });
  await prisma.tables.update({
    data: { isArchived: true },
    where: { id: Number(id) },
  });
  redirect("/backoffice/tables");
}

export async function createQrCodeImageUrl(table: Tables) {
  try {
    const orderAppUrl = `${config.orderAppUrl}?tableId=${table.id}`;

    const qrCodeImage = await Qrcode.toBuffer(orderAppUrl);

    const { url } = await put(`eat-go/table-${table.id}.png`, qrCodeImage, {
      access: "public",
    });

    return url;
  } catch (err) {
    console.log(err);
  }
}
