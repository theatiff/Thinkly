import { useContext } from "react";
import { ThinklyContext } from "../../provider/Provider";

const useThinkly = () => {
  return useContext(ThinklyContext);
};

export default useThinkly;
