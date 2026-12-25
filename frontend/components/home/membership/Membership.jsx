import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
const Membership = () => {
  const pacage = [
    {
      icon: <img src="/icons/rocket.svg" style={{ width: "60px" }} />,
      title: "Learner",
      text: "For students organising their own work.",
    },
    {
      icon: <img src="/icons/vip.svg" style={{ width: "60px" }} />,
      title: "Mentor",
      text: "For teachers guiding a class.",
    },
    {
      icon: <img src="/icons/diamond.svg" style={{ width: "60px" }} />,
      title: "Campus",
      text: "For schools and institutes.",
    },
  ];
  return (
    <Box maxWidth="1280px" mx="auto" py={10}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
        }}
      >
        <Box flex="1">
          <Typography
            variant="h6"
            sx={{
              textTransform: "uppercase",
              fontWeight: "bold",
              color: "#334155",
            }}
          >
            Plans</Typography>
          <Typography variant="h4" component="h2" color="#797979">
            Start free and choose more when you need it.</Typography>
        </Box>
        <Box flex="1">
          <Typography variant="body1" color="#797979">
            Simple and flexible plans for students, teachers and schools, so you can pick the one that matches the way you learn, teach and work.</Typography>
          <Link to="/subscription">
            <Button
              variant="contained"
              sx={{
                marginTop: "30px",
                backgroundColor: "#3b6fe0",
                color: "white",
                fontWeight: "bold",
                padding: "8px 16px",
                "&:hover": { backgroundColor: "#2f5fc9" },
              }}
            >
              View Plans
            </Button>
          </Link>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          mt: 8,
        }}
      >
        {pacage.map((item, index) => (
          <Box key={index} sx={{ textAlign: "center" }}>
            {item.icon}
            <Typography
              variant="h5"
              component="h3"
              color="#334155"
              textTransform="uppercase"
              fontWeight="bold"
              marginTop="10px"
            >
              {item.title}
            </Typography>
            <Typography variant="body2" color="#797979">
              {item.text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Membership;
