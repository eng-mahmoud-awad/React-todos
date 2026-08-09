const TodoSkeleton = () => {
  return (
    <div className="flex items-center justify-between   relative z-1000 min-w-2xl  bg-white/95 p-4 rounded-md">
      <div className="flex flex-col space-y-2">
        <div className="w-32 h-2 bg-gray-200 rounded-full animate-pulse dark:bg-gray-500"></div>
        <div className="w-24 h-2 bg-gray-200 rounded-full animate-pulse dark:bg-gray-400"></div>
      </div>
      <div className="flex items-center space-x-2">
        <div className=" w-20 h-9 bg-gray-300 rounded-md animate-pulse dark:bg-gray-500 w-12"></div>
        <div className=" w-20 h-9 bg-gray-300 rounded-md animate-pulse dark:bg-gray-500 w-12"></div>
      </div>
    </div>
  );
};

export default TodoSkeleton;
