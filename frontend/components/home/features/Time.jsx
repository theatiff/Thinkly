import { Box, Grid, Typography } from "@mui/material";

const Time = () => {
  return (
    <Grid
      container
      sx={{
        maxWidth: "1280px",
        mx: "auto",
        alignItems: "center",
      }}
    >
      <Grid item xs={12} md={6} data-aos="fade-up-left" >
        <img
          style={{
            width: "100%",
            borderRadius: "8px",
            objectFit: "cover",
          }}
          src="/images/time.svg"
          alt="Focus Planner"
        />
      </Grid>
      <Grid item xs={12} md={6} container data-aos="fade-up-left" >
        <Box
          sx={{
            marginLeft: "auto",
            textAlign: "right",
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#334155" }}
          >
            Focus Planner
          </Typography>
          <Typography variant="body1" color="#797979" marginTop="-10px">
            Plan your study time effectively.
          </Typography>
          <Typography variant="body1" color="#797979" marginTop="80px">
            We are planning a simple way to block out study time. Until then, give each task a deadline on your task board.
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
};

export default Time;
