"use server";

import { getCompanyId } from "@/libs/actions";
import { prisma } from "@/libs/prisma";
import { error } from "console";
import { redirect } from "next/navigation";
{
  /* import * as z from "zod";

const FromSchema = z.object({
  id: z.number({ message: "Id is Number" }),
  name: z.string().min(1, { message: "Name is String" }),
}); */
}

export async function getCompany() {
  const companyId = await getCompanyId();
  return await prisma.company.findFirst({ where: { id: companyId } });
}

export async function updateCompany(formData: FormData) {
  const id = formData.get("id");
  const name = formData.get("name") as string;

  await prisma.company.update({
    data: { name },
    where: { id: Number(id) },
  });

  redirect("/backoffice/settings");
}
