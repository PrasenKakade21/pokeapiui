export const LoadingSpinner = ({ message }) => (
  <div className="flex flex-col justify-center items-center h-48">
    <div className="relative">
      <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-red-500 dark:border-blue-400"></div>
    </div>
    <p className="mt-4 text-gray-600 dark:text-gray-300 text-xl font-medium">
      {message}
    </p>
  </div>
);
