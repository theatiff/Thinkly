import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Grid,
  Avatar,
} from "@mui/material";
import { IoSchoolSharp } from "react-icons/io5";
import { BiSolidInstitution } from "react-icons/bi";
import { PiStudentBold } from "react-icons/pi";
const plans = [
  {
    title: "Students",
    price: "Free",
    features: [
      "Posts & comments",
      "Task board",
      "Product listings",
    ],
    icon: <PiStudentBold fontSize="60px" />,
    color: "linear-gradient(to right, #334155, #334155)",
  },
  {
    title: "Teachers",
    price: "$99/month",
    features: [
      "Everything in Student",
      "Class tools (planned)",
      "Priority help (planned)",
    ],
    icon: <IoSchoolSharp fontSize="60px" />,
    color: "linear-gradient(to right, #334155, #3b6fe0)",
  },
  {
    title: "Professional / Business",
    price: "$299/month",
    features: [
      "Everything in Teacher",
      "Many accounts (planned)",
      "Custom setup (planned)",
    ],
    icon: <BiSolidInstitution fontSize="60px" />,
    color: "linear-gradient(to right, #3b6fe0, #3b6fe0)",
  },
];

const Subscription = () => {
  return (
    <Grid container spacing={4} justifyContent="center" sx={{ mt: 2, mb: 6 }}>
      {plans.map((plan, index) => (
        <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
          <Card
            sx={{
              textAlign: "center",
              borderRadius: "16px",
              boxShadow: 3,
              p: 2,
              background: plan.color,
              color: "#fff",
            }}
          >
            <Avatar
              sx={{
                width: 56,
                height: 56,
                mx: "auto",
                bgcolor: "transparent",
              }}
            >
              {plan.icon}
            </Avatar>
            <CardHeader
              title={plan.title}
              titleTypographyProps={{
                variant: "h6",
                fontWeight: "bold",
              }}
            />
            <CardContent>
              <Typography variant="h4" fontWeight="bold">
                {plan.price}
              </Typography>
              <ul
                style={{
                  listStyle: "none",
                  textAlign: "left",
                }}
              >
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <Typography variant="body1">✔ {feature}</Typography>
                  </li>
                ))}
              </ul>
              <Button
                variant="contained"
                sx={{
                  mt: 2,
                  bgcolor: "#fff",
                  color: "#334155",
                  fontWeight: "bold",
                  borderRadius: "100px",
                  "&:hover":{
                    bgcolor:"#fff"
                  }
                }}
              >
                Subscribe
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Subscription;
