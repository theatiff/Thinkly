import { Box, Grid, Typography } from "@mui/material";

const Test = () => {
  return (
    <Grid
      container
      sx={{
        maxWidth: "1280px",
        mx: "auto",
        alignItems: "center",
      }}
    >
      <Grid item xs={12} md={6} container data-aos="fade-up-left" >
        <Box
          sx={{
            marginLeft: "auto",
            textAlign: "left",
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#334155" }}
          >
            Quiz Corner
          </Typography>
          <Typography variant="body1" color="#797979" marginTop="-10px">
            Test your knowledge with our interactive quizzes.
          </Typography>
          <Typography variant="body1" color="#797979" marginTop="80px">
            We are planning short quizzes to help you check what you remember. This section is not available yet.
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={6} data-aos="fade-up-right" >
        <img
          style={{
            width: "100%",
            borderRadius: "8px",
            objectFit: "cover",
          }}
          src="/images/test.svg"
          alt="Quiz Corner"
        />
      </Grid>
    </Grid>
  );
};

export default Test;
