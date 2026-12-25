import { useState } from "react";
import axios from "axios";
import { Box, Typography, TextField, Button } from "@mui/material";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_SERVER_ENDPOINT}/newsletter`, { email });
      setNote(data.message);
      setEmail("");
    } catch (error) {
      setNote(error.response?.data?.message || "Something Went Wrong");
    }
  };
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "2rem",
        backgroundColor: "#334155",
        borderRadius: "5px",
        maxWidth: "1280px",
        margin: "2rem auto",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Box sx={{ marginRight: "2rem" }}>
        <Typography variant="h4" component="h1" gutterBottom color="white">
          Join our newsletter
        </Typography>
        <Typography
          variant="body1"
          sx={{ marginBottom: "1.5rem", color: "#d5dde8" }}
        >
          Leave your email and we will keep it on the list for product news.</Typography>
        <Box component="form" noValidate onSubmit={submit} sx={{ display: "flex", gap: "1rem" }}>
          <TextField
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            sx={{
              backgroundColor: "transparent",
              "& .MuiInputBase-input": {
                padding: "10px",
                background: "white",
                borderRadius: "5px",
              },
            }}
          />
          <Button
            type="submit"
            sx={{
              backgroundColor: "#3b6fe0",
              color: "white",
              "&:hover": { backgroundColor: "#3b6fe0" },
              padding: "0 15px",
            }}
          >
            Submit
          </Button>
        </Box>
        {note && <Typography color="white" mt={1} role="status">{note}</Typography>}
      </Box>
    </Box>
  );
};

export default Newsletter;
