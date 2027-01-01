import { useT } from '../i18n/translate';
export const LoadingSpinner = ({ message }) => {
  const t = useT();
  return (
  <div className="flex flex-col justify-center items-center h-48 min-w-56 rounded-2xl bg-dex-screen px-6">
    <div className="relative">
      <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-dex-blue"></div>
    </div>
    <p className="mt-4 text-neutral-700 text-center text-lg sm:text-xl font-medium">
      {t(message)}
    </p>
  </div>
  );
};
