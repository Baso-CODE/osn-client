import { PulseLoader } from "react-spinners";
const LoadingBlog = () => {
  return (
    <div className="flex items-center justify-center h-screen w-screen">
      <PulseLoader color="#004EB2" size={window.innerWidth < 768 ? 36 : 70} />
    </div>
  );
};

export default LoadingBlog;
