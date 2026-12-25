import PropTypes from "prop-types";
import { Box, Paper, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import AlertBox from "./AlertBox";

const AuthCard = ({ title, subtitle, children }) => (
  <Box minHeight="100vh" display="flex" flexDirection="column" alignItems="center" justifyContent="center" px={2} py={5}
    sx={{ background: "linear-gradient(160deg, #eef4ff 0%, #ffffff 70%)" }}>
    <AlertBox />
    <Box component={Link} to="/" display="flex" alignItems="center" gap={1} mb={3} sx={{ textDecoration: "none", color: "#334155" }}>
      <img src="/images/logo.svg" width="44" alt="" />
      <Typography variant="h4" sx={{ fontFamily: "Platypi" }}>Thinkly</Typography>
    </Box>
    <Paper elevation={0} sx={{ width: "100%", maxWidth: 420, p: { xs: 3, sm: 4 }, borderRadius: "24px", border: "1px solid #dbe6fb",
      boxShadow: "0 16px 40px rgba(51, 65, 85, 0.08)", "& .MuiOutlinedInput-root": { borderRadius: "14px" },
      "& .MuiButton-root": { borderRadius: "100px", py: 1.2 } }}>
      <Typography variant="h5" component="h1" fontWeight="bold" color="#334155" textAlign="center">{title}</Typography>
      <Typography color="#64748b" textAlign="center" mb={3}>{subtitle}</Typography>
      {children}
    </Paper>
  </Box>
);

AuthCard.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default AuthCard;
