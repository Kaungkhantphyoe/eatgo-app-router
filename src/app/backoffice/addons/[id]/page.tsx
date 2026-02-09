import { prisma } from "@/libs/prisma";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import { deleteAddon, getAddon, updateAddon } from "../action";
import { getCompanyAddonCategories, getCompanyAddons } from "@/libs/actions";

interface Prop {
  params: Promise<{ id: string }>;
}

export default async function UpdateAddon({ params }: Prop) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const addon = await getAddon(Number(id));
  const addonCategories = await getCompanyAddonCategories();

  return (
    <Box>
      <Box
        component={"form"}
        action={deleteAddon}
        sx={{ display: "flex", justifyContent: "flex-end" }}
      >
        <input name="id" type="hidden" value={id} />
        <Button
          variant="contained"
          color="error"
          type="submit"
          sx={{ width: "fit-content", mb: 2 }}
        >
          Delete
        </Button>
      </Box>
      <Box
        component={"form"}
        action={updateAddon}
        sx={{ display: "flex ", flexDirection: "column" }}
      >
        <input name="id" type="hidden" value={id} />
        <TextField defaultValue={addon?.name} name="name" />
        <TextField defaultValue={addon?.price} name="price" sx={{ my: 2 }} />
        <Typography variant="h6" sx={{ m: 1 }}>
          {" "}
          Addon Categories
        </Typography>
        <Box sx={{ border: "1px solid lightgray", borderRadius: 2, px: 2 }}>
          {addonCategories.map((addonCategory) => (
            <FormControlLabel
              key={addonCategory.id}
              sx={{ my: 1 }}
              control={
                <Checkbox
                  defaultChecked={addon.addonCategoryId === addonCategory.id}
                  name="addonCategories"
                  value={addonCategory.id}
                />
              }
              label={addonCategory.name}
            />
          ))}
        </Box>
        <FormControlLabel
          sx={{ mt: 1 }}
          control={
            <Checkbox defaultChecked={addon.isAvailable} name="isAvailable" />
          }
          label="Available"
        />
        <Box>
          <Button
            variant="contained"
            sx={{
              width: "fit-content",
              mt: 2,
              bgcolor: "#1D3557",
              "&:hover": { bgcolor: "#2d4466" },
            }}
            type="submit"
          >
            {" "}
            Update Addon{" "}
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
