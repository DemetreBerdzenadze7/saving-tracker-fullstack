import { useState } from "react";
import axios from "axios";

const useError = () => {
  const [error, setError] = useState("");

  return { error, setError };
};

export const getErrorMessage = (err: unknown) => {
  if (axios.isAxiosError(err) && err.response) {
    return (
      err.response.data?.message || "Something went wrong, please try again!"
    );
  }
  return "Something went wrong, please try again!";
};

export default useError;
