const Loading = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="flex flex-col items-center">

        <div className="h-16 w-16 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>

        <h2 className="mt-6 text-xl font-semibold text-gray-700">
          Loading...
        </h2>

      </div>
    </div>
  );
};

export default Loading;