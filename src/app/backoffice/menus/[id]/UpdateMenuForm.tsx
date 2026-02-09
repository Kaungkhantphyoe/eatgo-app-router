"use client";

import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import { createMenu, deleteMenu, updateMenu } from "../action";
import { MenuCategories, Menus } from "@prisma/client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { upload } from "@vercel/blob/client";
import Image from "next/image";

interface Props {
  menu: Menus;
  menuCategories: MenuCategories[];
  isAvailable: boolean;
  selected: number[];
}

export function UpdateMenuForm({
  menuCategories,
  menu,
  isAvailable,
  selected,
}: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleUpdateMenu = async (formData: FormData) => {
    try {
      setLoading(true);
      const file = formData.get("file") as File;

      if (file.size) {
        const { url } = await upload(file.name, file, {
          access: "public",
          handleUploadUrl: "/api/upload",
        });
        formData.set("imageUrl", url);
      }

      const response = await updateMenu(formData);

      if (response?.errors) {
        response?.errors.forEach((error) => toast.error(error.message));
      } else {
        toast.success("Success");
        router.push("/backoffice/menus");
      }

      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        component={"form"}
        action={deleteMenu}
        sx={{ display: "flex", justifyContent: "flex-end" }}
      >
        <input name="id" type="hidden" value={menu.id} />

        <Button
          variant="contained"
          color="error"
          type="submit"
          sx={{ width: "fit-content" }}
        >
          Delete Menu
        </Button>
      </Box>
      <Box
        component={"form"}
        action={handleUpdateMenu}
        sx={{ display: "flex", flexDirection: "column", mt: 3 }}
      >
        <input name="id" type="hidden" value={menu.id} />
        <TextField
          id="outlined-basic"
          variant="outlined"
          defaultValue={menu?.name}
          name="name"
        />
        <TextField
          id="outlined-basic"
          variant="outlined"
          sx={{ my: 2 }}
          defaultValue={menu?.price}
          name="price"
        />

        <Typography variant="h6" sx={{ mb: 1 }}>
          {" "}
          Menu Categories{" "}
        </Typography>
        <Box sx={{ border: "1px solid lightgray", borderRadius: 2, px: 2 }}>
          {menuCategories.map((menuCategory) => (
            <FormControlLabel
              key={menuCategory.id}
              sx={{ my: 1 }}
              control={
                <Checkbox
                  defaultChecked={selected?.includes(menuCategory.id)}
                  name="menuCategories"
                  value={menuCategory.id}
                />
              }
              label={menuCategory.name}
            />
          ))}
        </Box>
        <Image
          src={
            menu.imageUrl ||
            "https://y3khuhw79dd2ngzg.public.blob.vercel-storage.com/eat-go/menus/restaurant.png"
          }
          width={100}
          height={100}
          alt="menu image"
          unoptimized
        />
        <TextField type="file" name="file" sx={{ mt: 2 }} />
        <FormControlLabel
          sx={{ my: 2 }}
          control={<Checkbox defaultChecked={isAvailable} name="isAvailable" />}
          label="Available"
        />
        <Button variant="contained" sx={{ width: "fit-content" }} type="submit">
          {" "}
          Update Menu{" "}
        </Button>
      </Box>
    </>
  );
}
