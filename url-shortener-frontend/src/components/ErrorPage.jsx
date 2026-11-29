import { MdErrorOutline } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-[calc(100vh-64px)] flex justify-center">
      <div className="flex flex-col justify-center items-center gap-2">
        <MdErrorOutline className="w-20 h-20 text-red-500"/>
        <h1 className="font-bold text-3xl text-center">Oops! Something went wrong.</h1>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-500 px-3 py-2 text-white rounded-md mt-3 hover:bg-blue-700 transition-colors duration-300 cursor-pointer">
          Go back to home
        </button>
      </div>
    </div>
  )
}

export default ErrorPage