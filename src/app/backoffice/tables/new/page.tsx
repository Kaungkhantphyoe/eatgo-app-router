import { Box, Button, TextField } from "@mui/material";
import { createTable } from "../action";

export default function newTablePage() {
  return (
    <>
      <Box
        component={"form"}
        action={createTable}
        sx={{ display: "flex", flexDirection: "column", my: 3 }}
      >
        <TextField
          id="outlined-basic"
          label="Table"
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
          Create Table{" "}
        </Button>
      </Box>
    </>
  );
}
