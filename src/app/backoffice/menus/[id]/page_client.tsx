"use client";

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
import MultiSelect from "@/components/MultiSelect";
import { getMenuCategories } from "../../menu-categories/action";

interface Prop {
  params: Promise<{ id: string }>;
}

export default function UpdateMenu({ params }: Prop) {
  const [selected, setSelected] = useState<number[]>([]);
  const [menu, setMenu] = useState<Menus>();
  const [menuCategories, setMenuCategories] = useState<MenuCategories[]>([]);
  const router = useRouter();
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  useEffect(() => {
    if (id) {
      getMenu();
      handleGetMenuCategories();
    }
  }, [id]);

  const handleUpdateMenu = async () => {
    await fetch(`${config.backofficeApiUrl}/menus`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...menu, menuCategoryIds: selected }),
    });
    router.push("/backoffice/menus");
  };

  const getMenu = async () => {
    const response = await fetch(`${config.backofficeApiUrl}/menus/${id}`, {
      method: "GET",
      headers: { "content-type": "application/json" },
    });
    const dataFromMenu = await response.json();
    const { menu } = dataFromMenu;
    const selected = menu.menuCategoriesMenus.map(
      (item: MenuCategoriesMenus) => item.menuCategoryId,
    );
    setSelected(selected);
    setMenu(menu);
  };

  const handleGetMenuCategories = async () => {
    const menuCategories = await getMenuCategories();
    setMenuCategories(menuCategories);
  };

  const handleDeleteMenu = async () => {
    await fetch(`${config.backofficeApiUrl}/menus/${id}`, {
      method: "DELETE",
      headers: { "content-type": "application/json" },
    });
    router.push("/backoffice/menus");
  };

  if (!menu) return null;
  return (
    <>
      {" "}
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <h3> UpdateMenu Page </h3>{" "}
        <Button
          variant="outlined"
          startIcon={<DeleteIcon />}
          onClick={handleDeleteMenu}
        >
          Delete
        </Button>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", mt: 3 }}>
        <TextField
          id="outlined-basic"
          value={menu.name}
          variant="outlined"
          onChange={(evt) => setMenu({ ...menu, name: evt.target.value })}
        />
        <TextField
          id="outlined-basic"
          value={menu?.price}
          variant="outlined"
          sx={{ my: 2 }}
          onChange={(evt) =>
            setMenu({ ...menu, price: Number(evt.target.value) })
          }
        />

        <FormControlLabel
          label="Available"
          control={<Checkbox defaultChecked />}
          checked={menu?.isAvailable}
          onChange={(evt, value) => setMenu({ ...menu, isAvailable: value })}
        />
        <MultiSelect
          title="Menu Category"
          selected={selected}
          setSelected={setSelected}
          items={menuCategories}
        />
        <Button
          variant="contained"
          sx={{ width: "fit-content", mt: 3 }}
          onClick={handleUpdateMenu}
        >
          {" "}
          Update Menu{" "}
        </Button>
      </Box>
    </>
  );
}
