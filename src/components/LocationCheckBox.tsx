//useless
"use client";

import { Checkbox, FormControlLabel } from "@mui/material";
import { Locations } from "@prisma/client";

interface Prop {
  id: string;
  locations: Locations[];
}

export default function LocationCheckBox({ id, locations }: Prop) {
  if (!localStorage) return null;
  return (
    <FormControlLabel
      sx={{ my: 1 }}
      control={
        <Checkbox
          defaultChecked={id === localStorage.getItem("currentLocationId")}
          name="currentLocation"
          onChange={(_, checked) => {
            if (checked) {
              localStorage.setItem("currentLocationId", id);
            } else {
              localStorage.setItem(
                "currentLocationId",
                String(locations[0].id),
              );
            }
            //  window.dispatchEvent(newEvent("locationChanged"))
          }}
        />
      }
      label="Current Location"
    />
  );
}
