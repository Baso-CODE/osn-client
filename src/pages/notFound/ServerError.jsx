// eslint-disable-next-line react/prop-types
const ServerError = ({ message }) => {
  return (
    <div className="relative h-screen overflow-hidden bg-gray-900">
      {/* Background Image */}
      <img
        loading="lazy"
        src="/images/server-error.png"
        alt="Background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-45"></div>
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 md:px-12 py-32 xl:py-40">
        <div className="text-center text-white">
          <h1 className="text-5xl font-extrabold leading-tight mt-4">
            Oops, something went wrong
          </h1>
          <p className="text-8xl font-extrabold my-44 animate-bounce">500</p>
          <p className="text-xl font-medium mt-4">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default ServerError;
