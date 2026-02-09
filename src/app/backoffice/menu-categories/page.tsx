//"use client";

import ItemCard from "@/components/ItemCard";
import { config } from "@/config/config";
import { Box, Button, Card } from "@mui/material";
import { MenuCategories } from "@prisma/client";
//import { useRouter } from "next/navigation";
//import { useEffect, useState } from "react";
import CategoryIcon from "@mui/icons-material/Category";
import Link from "next/link";
import { getCompanyMenuCategories } from "@/libs/actions";

export default async function MenuCategoriesPage() {
  const menuCategories = await getCompanyMenuCategories();

  if (!menuCategories.length) return null;

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Link href={"/backoffice/menu-categories/new"}>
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
            Create Menu Category{" "}
          </Button>
        </Link>
      </Box>
      <Box
        sx={{
          display: "flex",
        }}
      >
        {menuCategories.map((menuCategory) => (
          <Box
            key={menuCategory.id}
            sx={{
              mt: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <ItemCard
              icon={<CategoryIcon fontSize="large" />}
              title={menuCategory.name}
              href={`/backoffice/menu-categories/${menuCategory.id}`}
              menuCategory={menuCategory}
            />
          </Box>
        ))}
      </Box>
    </>
  );
}
