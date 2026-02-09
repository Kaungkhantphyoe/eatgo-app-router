"use server";

import {
  getCompanyId,
  getCompanyLocations,
  getDbUserId,
  getSelectedLocation,
} from "@/libs/actions";
import { prisma } from "@/libs/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";

const FromSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
});

const CreateLocationValidate = FromSchema.omit({
  id: true,
});

const DeleteLocationValidate = FromSchema.omit({
  name: true,
});

export async function getLocation(id: number) {
  const location = await prisma.locations.findFirst({
    where: { id: Number(id) },
    include: {
      selectedLocations: true,
    },
  });

  if (!location) return redirect("/backoffice/locations");
  return location;
}

export async function createLocation(formData: FormData) {
  const { name } = CreateLocationValidate.parse({
    name: formData.get("name"),
  });
  await prisma.locations.create({
    data: {
      name,
      companyId: (await getCompanyId()) as number,
    },
  });
  redirect("/backoffice/locations");
}

export async function updateLocation(formData: FormData) {
  const { id, name } = FromSchema.parse({
    id: Number(formData.get("id")),
    name: formData.get("name"),
  });
  const selectedLocation = await getSelectedLocation();

  const isSelected = Boolean(formData.get("selected"));
  await prisma.locations.update({
    data: {
      name,
    },
    where: { id: Number(id) },
  });
  if (isSelected) {
    await prisma.selectedLocations.update({
      data: {
        userId: selectedLocation?.userId,
        locationId: Number(id),
      },
      where: {
        id: selectedLocation?.id,
      },
    });
  } else {
    await prisma.selectedLocations.update({
      data: {
        userId: selectedLocation?.userId,
        locationId: (await getCompanyLocations())[0].id,
      },
      where: {
        id: selectedLocation?.id,
      },
    });
  }
  revalidatePath("/backoffice/locations");
  redirect("/backoffice/locations");
}

export async function deleteLocation(formData: FormData) {
  const { id } = DeleteLocationValidate.parse({
    id: Number(formData.get("id")),
  });
  await prisma.locations.update({
    data: { isArchived: true },
    where: { id: Number(id) },
  });
  redirect("/backoffice/locations");
}
