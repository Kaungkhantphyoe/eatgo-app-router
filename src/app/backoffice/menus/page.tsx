import { MenuCard } from "@/components/MenuCard";
import { prisma } from "@/libs/prisma";
import { Box, Button } from "@mui/material";
import Link from "next/link";
import { getCompanyMenuCategories, getCompanyMenus } from "@/libs/actions";

export default async function MenuPage() {
  const menus = await getCompanyMenus();
  console.log(menus);

  if (!menus) return null;
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Link href={"/backoffice/menus/new"}>
          <Button
            variant="contained"
            sx={{
              bgcolor: "#1D3557",
              width: "fit-content",
              mt: 2,
              "&:hover": { bgcolor: "#2d4466" },
            }}
            //onClick={() => router.push("/backoffice/menu-categories/new")}
          >
            {" "}
            Create Menu{" "}
          </Button>
        </Link>
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 4,
          flexWrap: "wrap",
        }}
      >
        {menus.map((menu) => (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {" "}
            <MenuCard key={menu.id} menu={menu} />
          </Box>
        ))}
      </Box>
    </>
  );
}

{
  /*"use client";

import { config } from "@/config/config";
import { Box, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menus } from "@prisma/client";
import { MenuCard } from "@/components/MenuCard";

export default function MenuPage() {
  const [menus, setMenus] = useState<Menus[]>([]);
  const router = useRouter();

  useEffect(() => {
    getMenu();
  }, []);

  const getMenu = async () => {
    const response = await fetch(`${config.backofficeApiUrl}/menus`, {
      method: "GET",
      headers: { "content-type": "application/json" },
    });
    const dataFromServer = await response.json();
    const { menus } = dataFromServer;
    setMenus(menus);
  };

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          sx={{
            bgcolor: "#1D3557",
            width: "fit-content",
            mt: 2,
            "&:hover": { bgcolor: "#2d4466" },
          }}
          onClick={() => router.push("/backoffice/menus/new")}
        >
          {" "}
          Create Menu{" "}
        </Button>
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 4,
          flexWrap: "wrap",
        }}
      >
        {menus.map((menu) => (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {" "}
            <MenuCard key={menu.id} menu={menu} />
          </Box>
        ))}
      </Box>
    </>
  );
}

//
 */
}
