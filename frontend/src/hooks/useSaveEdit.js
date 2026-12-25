import axios from "axios";
import Cookies from "js-cookie";
import useThinkly from "./useThinkly";

// Sends a PATCH and shows the result. Returns the response data on success.
const useSaveEdit = () => {
  const { setAlertBoxOpenStatus, setAlertMessage, setAlertSeverity } = useThinkly();
  const show = (severity, message) => {
    setAlertSeverity(severity);
    setAlertMessage(message);
    setAlertBoxOpenStatus(true);
  };
  return async (path, body) => {
    try {
      const { data } = await axios.patch(`${import.meta.env.VITE_SERVER_ENDPOINT}${path}`, body, {
        headers: { Authorization: `Bearer ${Cookies.get(import.meta.env.VITE_TOKEN_KEY)}` },
      });
      show("success", data.message);
      return data;
    } catch (error) {
      show("error", error.response?.data?.message || error.message);
      return null;
    }
  };
};

export default useSaveEdit;
