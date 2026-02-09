import { Box, Button, TextField } from "@mui/material";
import { createMenuCategory } from "../action";

export default function newMenuCategoryPage() {
  return (
    <>
      <Box
        component={"form"}
        action={createMenuCategory}
        sx={{ display: "flex", flexDirection: "column", my: 3 }}
      >
        <TextField
          id="outlined-basic"
          label="Menu Category"
          variant="outlined"
          defaultValue={""}
          name="name"
        />

        <Button
          variant="contained"
          sx={{
            width: "fit-content",
            mt: 3,
            bgcolor: "#1D3557",
            "&:hover": { bgcolor: "#2d4466" },
          }}
          type="submit"
        >
          {" "}
          Create Menu Categories{" "}
        </Button>
      </Box>
    </>
  );
}

{
  /*
  "use client";

import { config } from "@/config/config";

import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MenuCategories } from "@prisma/client";

const defaultMenuCategory = { name: "" };
export default function NewMenu() {
  const [newMenuCategory, setNewMenuCategory] =
    useState<Partial<MenuCategories>>(defaultMenuCategory);
  const router = useRouter();

  const handleCreateMenuCategories = async () => {
    const isValid = newMenuCategory.name;
    await fetch(`${config.backofficeApiUrl}/menu-categories`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(newMenuCategory),
    });
    router.push("/backoffice/menu-categories");
  };

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", my: 3 }}>
        <TextField
          id="outlined-basic"
          label="Menu Category"
          variant="outlined"
          onChange={(evt) =>
            setNewMenuCategory({ ...newMenuCategory, name: evt.target.value })
          }
        />

        <Button
          variant="contained"
          sx={{ width: "fit-content", mt: 3 }}
          onClick={handleCreateMenuCategories}
        >
          {" "}
          Create Menu Categories{" "}
        </Button>
      </Box>
    </>
  );
}
 */
}
