"use client";
import { TextField, Box } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import React, { useState } from 'react';

export default function SearchBar({ faqs, setfaqs,initialData }) {
  const [searchTerm, setSearchTerm] = useState('')
  
  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchTerm(value)
    if (value === '') {
      setfaqs(initialData);
    } else {
    const filterQuestions = faqs.filter(quest => {
      const questionLowerCase = quest.question.toLowerCase();
      const searchLetters = new Set(value.toLowerCase());
      for (const letter of searchLetters) {
        if (!questionLowerCase.includes(letter)) {
          return false; 
        }
      }
      return true; 
    });
    
    
    setfaqs(filterQuestions)
    }
  };
  return (
    <Box sx={{ display: "flex", padding: "0.5rem" }}>
      <IconButton type="submit" aria-label="search">
        <SearchIcon style={{ fill: "rgb(51,87,155)" }} />
      </IconButton>
      <TextField
        fullWidth
        id="outlined-basic"
        placeholder="Search..."
        variant="outlined"
        value={searchTerm}
        onChange={handleSearch}
      />
    </Box>
  );
}
