import { useT } from '../i18n/translate';
export const ErrorMessage = ({ error }) => {
  const t = useT();
  return (
  <div className="bg-red-100 border border-red-500/60 text-dex-red-dark px-4 py-3 rounded-lg relative mb-4 text-center text-lg" role="alert">
    <strong className="font-bold">{t('Oops!')} </strong>
    <span className="block sm:inline">{t(error)}</span>
  </div>
  );
};
