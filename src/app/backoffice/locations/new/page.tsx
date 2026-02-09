import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
} from "@mui/material";

import { createLocation } from "../action";

export default async function newLocationPage() {
  return (
    <>
      <Box
        component={"form"}
        action={createLocation}
        sx={{ display: "flex", flexDirection: "column", my: 3 }}
      >
        <TextField
          id="outlined-basic"
          label="Location"
          variant="outlined"
          defaultValue={""}
          name="name"
        />

        <Button
          variant="contained"
          sx={{
            mt: 2,
            width: "fit-content",
            bgcolor: "#1D3557",
            "&:hover": { bgcolor: "#2d4466" },
          }}
          type="submit"
        >
          {" "}
          Create Location{" "}
        </Button>
      </Box>
    </>
  );
}
