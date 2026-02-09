import { prisma } from "@/libs/prisma";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
} from "@mui/material";
import {
  deleteMenuCategory,
  getMenuCategory,
  updateMenuCategory,
} from "../action";

interface Prop {
  params: Promise<{ id: string }>;
}

export default async function UpdateMenuCategory({ params }: Prop) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const menuCategory = await getMenuCategory(Number(id));
  const isAvailable = menuCategory.disabledLocationsMenuCategories.find(
    (item) => item.menuCateoryId === Number(id),
  )
    ? false
    : true;

  return (
    <Box>
      <Box
        component={"form"}
        action={deleteMenuCategory}
        sx={{ display: "flex", justifyContent: "flex-end" }}
      >
        <input name="id" type="hidden" value={id} />
        <Button
          variant="contained"
          color="error"
          type="submit"
          sx={{ width: "fit-content" }}
        >
          Delete
        </Button>
      </Box>
      <Box
        component={"form"}
        action={updateMenuCategory}
        sx={{ display: "flex", flexDirection: "column", mt: 3 }}
      >
        <input name="id" type="hidden" value={id} />
        <TextField defaultValue={menuCategory?.name} name="name" />
        <FormControlLabel
          sx={{ my: 1 }}
          control={<Checkbox defaultChecked={isAvailable} name="isAvailable" />}
          label="Available"
        />

        <Box>
          <Button
            variant="contained"
            sx={{
              width: "fit-content",
              bgcolor: "#1D3557",
              "&:hover": { bgcolor: "#2d4466" },
            }}
            type="submit"
          >
            {" "}
            Update Menu Categories{" "}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
{
  /* "use client";

import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
} from "@mui/material";
import { config } from "@/config/config";
import DeleteIcon from "@mui/icons-material/Delete";
import { MenuCategories, MenuCategoriesMenus, Menus } from "@prisma/client";

interface Prop {
  params: Promise<{ id: string }>;
}

export default function UpdateMenuCategory({ params }: Prop) {
  const [menuCategories, setMenuCategories] = useState<MenuCategories>();
  const router = useRouter();
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  useEffect(() => {
    if (id) {
      getMenuCategories();
    }
  }, [id]);

  const handleUpdateMenuCategory = async () => {
    await fetch(`${config.backofficeApiUrl}/menu-categories`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(menuCategories),
    });
    router.push("/backoffice/menu-categories");
  };

  const getMenuCategories = async () => {
    const response = await fetch(
      `${config.backofficeApiUrl}/menu-categories/${id}`,
      {
        method: "GET",
        headers: { "content-type": "application/json" },
      },
    );
    const dataFromMenu = await response.json();
    const { menuCategory } = dataFromMenu;
    setMenuCategories(menuCategory);
  };

  const handleDeleteMenuCategory = async () => {
    await fetch(`${config.backofficeApiUrl}/menu-categories/${id}`, {
      method: "DELETE",
      headers: { "content-type": "application/json" },
    });
    router.push("/backoffice/menu-categories");
  };

  if (!menuCategories) return null;

  return (
    <>
      {" "}
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <h3> UpdateMenu Page </h3>{" "}
        <Button
          variant="outlined"
          startIcon={<DeleteIcon />}
          onClick={handleDeleteMenuCategory}
        >
          Delete
        </Button>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", mt: 3 }}>
        <TextField
          id="outlined-basic"
          value={menuCategories?.name}
          variant="outlined"
          onChange={(evt) =>
            setMenuCategories({ ...menuCategories, name: evt.target.value })
          }
        />

        <Button
          variant="contained"
          sx={{ width: "fit-content", mt: 3 }}
          onClick={handleUpdateMenuCategory}
        >
          {" "}
          Update Menu{" "}
        </Button>
      </Box>
    </>
  );
}
*/
}
