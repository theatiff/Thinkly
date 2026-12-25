import { Box, Grid, Typography } from "@mui/material";

const Task = () => {
  return (
    <Grid
      container
      sx={{
        maxWidth: "1280px",
        mx: "auto",
        alignItems: "center",
      }}
    >
      <Grid item xs={12} md={6} container data-aos="fade-up-left"  >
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
            Task Board
          </Typography>
          <Typography variant="body1" color="#797979" marginTop="-10px">
            From to-do to done.
          </Typography>
          <Typography variant="body1" color="#797979" marginTop="80px">
            Add a task with a deadline and a priority, then drag it across three columns as you work. You can edit or remove it at any time.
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
          src="/images/task.svg"
          alt="Task Board"
        />
      </Grid>
    </Grid>
  );
};

export default Task;
