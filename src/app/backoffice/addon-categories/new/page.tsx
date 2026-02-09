import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { createAddonCategory } from "../action";
import { getCompanyMenus } from "@/libs/actions";

export default async function newAddonCategoryPage() {
  const menus = await getCompanyMenus();
  return (
    <>
      <Box
        component={"form"}
        action={createAddonCategory}
        sx={{ display: "flex", flexDirection: "column", my: 3 }}
      >
        <TextField
          id="outlined-basic"
          label="Addon Category"
          variant="outlined"
          defaultValue={""}
          name="name"
        />
        <Typography variant="h6" sx={{ m: 1 }}>
          {" "}
          Menus{" "}
        </Typography>
        <Box sx={{ border: "1px solid lightgray", borderRadius: 2, px: 2 }}>
          {menus.map((menu) => (
            <FormControlLabel
              key={menu.id}
              sx={{ my: 1 }}
              control={<Checkbox name="menus" value={menu.id} />}
              label={menu.name}
            />
          ))}
        </Box>
        <FormControlLabel
          sx={{ my: 2 }}
          control={<Checkbox defaultChecked name="isRequired" />}
          label="Required"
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
          Create Addon Category{" "}
        </Button>
      </Box>
    </>
  );
}
