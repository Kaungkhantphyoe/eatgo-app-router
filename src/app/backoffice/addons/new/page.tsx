import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { createAddon } from "../action";
import { getCompanyAddonCategories, getCompanyAddons } from "@/libs/actions";

export default async function newAddonPage() {
  const addonCategories = await getCompanyAddonCategories();
  return (
    <>
      <Box
        component={"form"}
        action={createAddon}
        sx={{ display: "flex", flexDirection: "column", my: 3 }}
      >
        <TextField
          id="outlined-basic"
          label="Addon"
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
                <Checkbox name="addonCategories" value={addonCategory.id} />
              }
              label={addonCategory.name}
            />
          ))}
        </Box>
        <FormControlLabel
          sx={{ my: 2 }}
          control={<Checkbox defaultChecked name="isAvailable" />}
          label="Available"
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
          Create Addon{" "}
        </Button>
      </Box>
    </>
  );
}
