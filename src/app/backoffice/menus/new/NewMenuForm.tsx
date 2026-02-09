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
import { createMenu } from "../action";
import { MenuCategories } from "@prisma/client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { upload } from "@vercel/blob/client";

interface Props {
  menuCategories: MenuCategories[];
}

export function NewMenuForm({ menuCategories }: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCreateMenuServerUpload = async (formData: FormData) => {
    setLoading(true);
    const response = await createMenu(formData);
    if (response?.errors) {
      response?.errors.forEach((error) => toast.error(error.message));
    } else {
      toast.success("Created Menu Sucessfully.");
      router.push("/backoffice/menus");
    }
    setTimeout(() => {
      setLoading(false);
    }, 5000);
  };

  const handleCreateMenuClientUpload = async (formData: FormData) => {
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

      const response = await createMenu(formData);
      response?.errors.forEach((error) => toast.error(error.message));
      if (response?.errors) {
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
    <Box
      component={"form"}
      action={handleCreateMenuClientUpload}
      sx={{ display: "flex", flexDirection: "column", mt: 3 }}
    >
      <TextField
        id="outlined-basic"
        label="Menu"
        variant="outlined"
        defaultValue={""}
        name="name"
      />
      <TextField
        id="outlined-basic"
        label="Price"
        variant="outlined"
        sx={{ my: 2 }}
        defaultValue={""}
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
            control={<Checkbox name="menuCategories" value={menuCategory.id} />}
            label={menuCategory.name}
          />
        ))}
      </Box>
      <TextField type="file" name="file" sx={{ mt: 2 }} />
      <FormControlLabel
        sx={{ my: 2 }}
        control={<Checkbox defaultChecked name="isAvailable" />}
        label="Available"
      />
      {loading ? (
        <CircularProgress />
      ) : (
        <Button variant="contained" sx={{ width: "fit-content" }} type="submit">
          {" "}
          Create Menu
        </Button>
      )}
    </Box>
  );
}
