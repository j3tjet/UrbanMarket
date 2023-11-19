"use client";
import { TextField, Box } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar() {
  const setSearchQuery = (value) => {
    console.log(value);
  };
  return (
    <Box sx={{ display: "flex", padding: "0.5rem" }}>
      <IconButton type="submit" aria-label="search">
        <SearchIcon style={{ fill: "blue" }} />
      </IconButton>
      <TextField
        fullWidth
        id="outlined-basic"
        placeholder="Search..."
        variant="outlined"
        onInput={(e) => {
          setSearchQuery(e.target.value);
        }}
      />
    </Box>
  );
}
