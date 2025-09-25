export const ErrorMessage = ({ error }) => (
  <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg relative mb-4 text-center text-lg" role="alert">
    <strong className="font-bold">Oops! </strong>
    <span className="block sm:inline">{error}</span>
  </div>
);
