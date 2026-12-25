import { Box, Typography, Button, Stack, Divider } from "@mui/material";
import { Link } from "react-router-dom";

const groups = [
  { title: "Explore", links: [["Community", "/community"], ["Forums", "/forums"]] },
  { title: "Read", links: [["Case Studies", "/case-studies"], ["Blogs", "/blogs"]] },
  { title: "Thinkly", links: [["About Us", "/about"], ["Careers", "/career"], ["Contact Us", "/contact"]] },
];
const linkStyle = { color: "#d5dde8", textDecoration: "none" };

const Footer = () => (
  <Box component="footer" sx={{ backgroundColor: "#334155", color: "white", borderTop: "3px solid #3b6fe0", px: 3, pt: 6, pb: 3 }}>
    <Box maxWidth="1100px" mx="auto" textAlign="center">
      <Typography variant="h4" sx={{ fontFamily: "Platypi" }}>Thinkly</Typography>
      <Typography sx={{ color: "#d5dde8", mb: 3 }}>Learn together, move forward</Typography>
      <Button component={Link} to="/registration" variant="contained" sx={{ borderRadius: "100px", px: 4 }}>
        Start free
      </Button>
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="center" spacing={{ xs: 3, sm: 10 }} my={5}>
        {groups.map((group) => (
          <Stack key={group.title} spacing={1}>
            <Typography fontWeight="bold" sx={{ color: "#a8c5ff" }}>{group.title}</Typography>
            {group.links.map(([label, to]) => (
              <Link key={to} to={to} style={linkStyle}>{label}</Link>
            ))}
          </Stack>
        ))}
        <Stack spacing={1}>
          <Typography fontWeight="bold" sx={{ color: "#a8c5ff" }}>Contact</Typography>
          <a href="mailto:thiatiff@gmail.com" style={linkStyle}>thiatiff@gmail.com</a>
          <a href="https://github.com/theatiff" target="_blank" rel="noreferrer" style={linkStyle}>GitHub: theatiff</a>
        </Stack>
      </Stack>
      <Divider sx={{ borderColor: "#526077", mb: 2 }} />
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={1}>
        <Typography variant="body2">© {new Date().getFullYear()} Thinkly</Typography>
        <Stack direction="row" spacing={3} justifyContent="center">
          <Link to="/privacy" style={linkStyle}>Privacy Policy</Link>
          <Link to="/terms" style={linkStyle}>Terms of Service</Link>
        </Stack>
      </Stack>
    </Box>
  </Box>
);

export default Footer;
