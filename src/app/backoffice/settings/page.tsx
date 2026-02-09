import { Box, Button, TextField } from "@mui/material";
import { getCompany, updateCompany } from "./action";
import toast from "react-hot-toast";

export default async function UpdateCompanyCategory() {
  const company = await getCompany();

  return (
    <>
      <Box
        component={"form"}
        action={updateCompany}
        sx={{ display: "flex", flexDirection: "column" }}
      >
        <TextField defaultValue={company?.name} name="name" />
        <input name="id" type="hidden" defaultValue={company?.id} />
        <Box>
          <Button
            variant="contained"
            sx={{
              mt: 3,
              width: "fit-content",
              bgcolor: "#1D3557",
              "&:hover": { bgcolor: "#2d4466" },
            }}
            type="submit"
          >
            {" "}
            Update Company{" "}
          </Button>
        </Box>
      </Box>
    </>
  );
}
