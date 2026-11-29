import { useEffect } from "react";
import { useParams } from "react-router-dom";

const RedirectPage = () => {
  const { url } = useParams();

  useEffect(() => {
    if (url) {
      window.location.href = `${import.meta.env.VITE_BACKEND_URL}/${url}`;
    }
  }, [url]);

  return <p>Redirecting...</p>
}

export default RedirectPage