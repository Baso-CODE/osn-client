import { PacmanLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center h-screen w-screen">
      <PacmanLoader color="#004EB2" size={window.innerWidth < 768 ? 36 : 70} />
    </div>
  );
};

export default LoadingSpinner;
