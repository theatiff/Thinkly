import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { Card, CardContent, Typography, Button } from "@mui/material";

const UserDetail = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_SERVER_ENDPOINT}/users/${userId}`, {
        headers: { Authorization: `Bearer ${Cookies.get(import.meta.env.VITE_TOKEN_KEY)}` },
      })
      .then(({ data }) => setUser(data.user))
      .catch((error) => setMessage(error.response?.data?.message || error.message));
  }, [userId]);

  return (
    <Card sx={{ m: 2 }}>
      <CardContent>
        {user ? (
          <>
            <Typography variant="h4">{user.fullName}</Typography>
            <Typography>{user.email}</Typography>
            <Typography>Role: {user.role}</Typography>
            <Typography>Joined: {new Date(user.createdAt).toLocaleDateString()}</Typography>
          </>
        ) : (
          <Typography>{message}</Typography>
        )}
        <Button component={Link} to="/dashboard/users">Back to users</Button>
      </CardContent>
    </Card>
  );
};

export default UserDetail;
