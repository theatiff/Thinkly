import EditDialog from "../../../components/common/EditDialog";
import useSaveEdit from "../../hooks/useSaveEdit";
import { Box, TextField, Typography } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import useThinkly from "../../hooks/useThinkly";

const Users = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const saveEdit = useSaveEdit();
  const {
    setLoadingStatus,
    setAlertBoxOpenStatus,
    setAlertMessage,
    setAlertSeverity,
  } = useThinkly();

  const handleDelete = async (userId) => {
    try {
      setLoadingStatus(true);
      const response = await axios.delete(
        `${import.meta.env.VITE_SERVER_ENDPOINT}/users/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${Cookies.get(
              import.meta.env.VITE_TOKEN_KEY
            )}`,
          },
        }
      );
      if (response.data.status) {
        setData((prevData) => prevData.filter((item) => item._id !== userId));
        setAlertBoxOpenStatus(true);
        setAlertSeverity("success");
        setAlertMessage(response.data.message);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      setAlertBoxOpenStatus(true);
      setAlertSeverity("error");
      setAlertMessage(
        error.response?.data?.message || "Failed to delete user."
      );
    } finally {
      setLoadingStatus(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingStatus(true);
        const response = await axios.get(
          `${import.meta.env.VITE_SERVER_ENDPOINT}/users`,
          {
            headers: {
              Authorization: `Bearer ${Cookies.get(
                import.meta.env.VITE_TOKEN_KEY
              )}`,
            },
            params: { query: search.trim() },
          }
        );
        if (response.data.status) {
          setData(response.data.users);
        } else {
          throw new Error(response.data.message);
        }
      } catch (error) {
        setAlertBoxOpenStatus(true);
        setAlertSeverity("error");
        setAlertMessage(error.message || "Failed to fetch users.");
      } finally {
        setLoadingStatus(false);
      }
    };
    fetchData();
  }, [search]);

  if (!data.length) {
    return (
      <>
        <Box sx={{ width: "97%", margin: 2 }}>
          <TextField
            fullWidth
            label="Search Users"
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>
        <Box>
          <Typography
            variant="h1"
            textAlign="center"
            color="#334155"
            component="h1"
          >
            No User Available
          </Typography>
        </Box>
      </>
    );
  }

  return (
    <>
      <Box sx={{ width: "97%", margin: 2 }}>
        <TextField
          fullWidth
          label="Search Users"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>

      <Box
        sx={{
          height: "88vh",
          overflowY: "scroll",
          "&::-webkit-scrollbar": {
            display: "none",
          },
          marginLeft: 2,
          marginRight: 2,
        }}
      >
        <TableContainer component={Paper}>
          <Table aria-label="users table">
            <TableHead sx={{ backgroundColor: "#3b6fe0" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  #
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Name
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Email
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Role
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((item, index) => (
                <TableRow key={item._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <Link
                      style={{ color: "inherit" }}
                      to={`/dashboard/users/${item._id}`}
                    >
                      {item.fullName}
                    </Link>
                  </TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.role}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <EditIcon titleAccess="Edit" sx={{ cursor: "pointer" }} onClick={() => setEditing(item)} />
                      <DeleteIcon
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleDelete(item._id)}
                      />
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <EditDialog title="Edit User" values={editing} onClose={() => setEditing(null)}
          onSave={async (form) => {
            const result = await saveEdit(`/users/${editing._id}`, form);
            if (result) {
              setData((prev) => prev.map((u) => (u._id === editing._id ? result.user : u)));
              setEditing(null);
            }
          }}
          fields={[{ name: "fullName", label: "Name" }, { name: "email", label: "Email", type: "email" }]} />
      </Box>
    </>
  );
};

export default Users;
