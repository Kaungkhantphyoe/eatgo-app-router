"use client";

import { config } from "@/config/config";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
//import { useRouter } from "next/router";
import { MenuCategories, Menus } from "@prisma/client";
import MultiSelect from "@/components/MultiSelect";
import { useRouter } from "next/navigation";

const defaultMenu = { name: "", price: 0, isAvailable: true };
export default function NewMenu() {
  const [selected, setSelected] = useState<number[]>([]);
  const [menuCategories, setMenuCategories] = useState<MenuCategories[]>([]);
  const [newMenu, setNewMenu] = useState<Partial<Menus>>(defaultMenu);
  const router = useRouter();

  const handleCreateMenu = async () => {
    const isValid = newMenu.name && selected;
    if (!isValid) return alert("Requried Menu Name And Menu Category ");
    await fetch(`${config.backofficeApiUrl}/menus`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...newMenu, menuCategoryIds: selected }),
    });
    router.push("/backoffice/menus");
  };

  useEffect(() => {
    getMenuCategories();
  }, []);

  const getMenuCategories = async () => {
    const response = await fetch(`${config.backofficeApiUrl}/menu-categories`, {
      method: "GET",
      headers: { "content-type": "application/json" },
    });
    const data = await response.json();
    const { menuCategories } = data;
    setMenuCategories(menuCategories);
  };

  return (
    <>
      {" "}
      <Box sx={{ display: "flex", flexDirection: "column", mt: 3 }}>
        <TextField
          id="outlined-basic"
          label="Menu"
          variant="outlined"
          onChange={(evt) => setNewMenu({ ...newMenu, name: evt.target.value })}
        />
        <TextField
          id="outlined-basic"
          label="Price"
          variant="outlined"
          sx={{ my: 2 }}
          onChange={(evt) =>
            setNewMenu({ ...newMenu, price: Number(evt.target.value) })
          }
        />
        <MultiSelect
          title="Menu Category"
          selected={selected}
          setSelected={setSelected}
          items={menuCategories}
        />
        <FormControlLabel
          sx={{ my: 1 }}
          control={<Checkbox defaultChecked />}
          label="Available"
          onChange={(evt, value) =>
            setNewMenu({ ...newMenu, isAvailable: value })
          }
        />

        <Button
          variant="contained"
          sx={{ width: "fit-content" }}
          onClick={handleCreateMenu}
        >
          {" "}
          Create Menu{" "}
        </Button>
      </Box>
    </>
  );
}
