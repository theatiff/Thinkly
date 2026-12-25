import {
  Box,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  Button,
  Divider,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import GoogleIcon from "@mui/icons-material/Google";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import axios from "axios";
import useThinkly from "../hooks/useThinkly";
import AuthCard from "../../components/common/AuthCard";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

const Login = () => {
  const navigate = useNavigate();
  const [remember, setRemember] = useState(false);
  // alert message
  const { setAlertBoxOpenStatus, setAlertMessage, setAlertSeverity } =
    useThinkly();
  // form validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: yupResolver(schema),
  });

  // form submit
  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_ENDPOINT}/users/login`,
        data
      );
      if (response.data.status) {
        Cookies.set(import.meta.env.VITE_TOKEN_KEY, response.data.token, {
          expires: remember ? Number(import.meta.env.VITE_COOKIE_EXPIRES) || 1 : undefined,
          path: "",
        });
        Cookies.set(import.meta.env.VITE_USER_ROLE, response.data.user.role, {
          expires: remember ? Number(import.meta.env.VITE_COOKIE_EXPIRES) || 1 : undefined,
          path: "",
        });
        if (response.data.user.role === "user") {
          navigate("/profile");
        } else if (response.data.user.role === "admin") {
          navigate("/dashboard");
        } else {
          setAlertBoxOpenStatus(true);
          setAlertSeverity("error");
          setAlertMessage("Something Went Wrong");
        }
      } else {
        setAlertBoxOpenStatus(true);
        setAlertSeverity("error");
        setAlertMessage(response.data.message);
      }
    } catch (error) {
      console.log(error);
      setAlertBoxOpenStatus(true);
      setAlertSeverity("error");
      setAlertMessage("Something Went Wrong");
      // server error message with status code
      error.response.data.message
        ? setAlertMessage(error.response.data.message)
        : setAlertMessage(error.message);
    }
  };

  // check if user is already logged in
  useEffect(() => {
    const token = Cookies.get(import.meta.env.VITE_TOKEN_KEY);
    const role = Cookies.get(import.meta.env.VITE_USER_ROLE);
    if (token && role) {
      if (role === "user") {
        navigate("/profile");
      } else if (role === "admin") {
        navigate("/dashboard");
      }
    } else {
      Cookies.remove(import.meta.env.VITE_TOKEN_KEY, { path: "" });
      Cookies.remove(import.meta.env.VITE_USER_ROLE, { path: "" });
    }
  }, []);

  return (
    <AuthCard title="Good to see you" subtitle="Log in to continue">
      <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
        <TextField fullWidth placeholder="Enter Email" sx={{ mb: 2 }}
          error={!!errors.email} helperText={errors.email?.message} {...register("email")} />
        <TextField fullWidth placeholder="Enter Password" type="password" sx={{ mb: 2 }}
          error={!!errors.password} helperText={errors.password?.message} {...register("password")} />
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <FormControlLabel label="Remember me" sx={{ color: "#64748b" }}
            control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} />} />
          <Link to="/forgot-password"><Typography variant="body2">Forgot password?</Typography></Link>
        </Box>
        <Button type="submit" variant="contained" disableElevation fullWidth sx={{ mt: 1 }}>
          Log In
        </Button>
      </Box>
      <Divider sx={{ my: 2, color: "#94a3b8" }}>or</Divider>
      <Button variant="outlined" fullWidth startIcon={<GoogleIcon />}>
        Continue with Google
      </Button>
      <Typography variant="body2" textAlign="center" color="#64748b" mt={3}>
        Don't have an account? <Link to="/registration">Join now</Link>
      </Typography>
    </AuthCard>
  );
};

export default Login;
