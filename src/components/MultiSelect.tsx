import React, { SetStateAction } from "react";
import {
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Checkbox,
  ListItemText,
} from "@mui/material";
import { Menus, MenuCategories } from "@prisma/client";

interface Props {
  title: string;
  selected: number[];
  setSelected: (value: SetStateAction<number[]>) => void;
  items: MenuCategories[] | Menus[];
}

const MultiSelect = ({ title, selected, setSelected, items }: Props) => {
  return (
    <FormControl sx={{ width: "100%" }}>
      <InputLabel>{title}</InputLabel>
      <Select
        multiple
        value={selected}
        input={<OutlinedInput label={title} />}
        onChange={(evt) => {
          const selectedValues = evt.target.value as number[];
          setSelected(selectedValues);
        }}
        renderValue={() => {
          return selected
            .map((itemId) => items.find((item) => item.id === itemId))
            .map((item: any) => item.name)
            .join(", ");
        }}
      >
        {items.map((item) => (
          <MenuItem key={item.id} value={item.id}>
            <Checkbox checked={selected.includes(item.id)} />
            <ListItemText primary={item.name} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default MultiSelect;
