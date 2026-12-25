import { Box, Grid, Typography } from "@mui/material";

const Thoughts = () => {
  return (
    <Grid
      container
      sx={{
        maxWidth: "1280px",
        mx: "auto",
        alignItems: "center",
      }}
    >
      <Grid item xs={12} md={6} data-aos="fade-up-left">
        <img
          style={{
            width: "100%",
            borderRadius: "8px",
            objectFit: "cover",
          }}
          src="/images/thoughts.svg"
          alt="Idea Board"
        />
      </Grid>
      <Grid item xs={12} md={6} container data-aos="fade-up-right">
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
            Idea Board
          </Typography>
          <Typography variant="body1" color="#797979" marginTop="-10px">
            Say it, then make it better.
          </Typography>
          <Typography variant="body1" color="#797979" marginTop="80px">
            Write a post, tag it and choose who sees it. Classmates can react and leave a comment, so a rough idea can grow into a clear one.
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
};

export default Thoughts;
