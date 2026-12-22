import { useEffect } from "react";
import { navigate } from "../utils/navigation";

export default function useRequireAuth() {
  useEffect(() => {
    if (localStorage.getItem("soiot-auth") !== "true") {
      navigate("/login");
    }
  }, []);
}
