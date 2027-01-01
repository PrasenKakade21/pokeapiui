import { Globe } from 'lucide-react';
import SearchSelect from './SearchSelect';
import { LANGUAGES, useLanguage } from '../i18n/language';

const LanguagePicker = () => {
  const { lang, setLang } = useLanguage();
  const current = LANGUAGES.find((l) => l.value === lang);

  return (
    <SearchSelect
      value={lang}
      onChange={setLang}
      options={LANGUAGES}
      placeholder="Language"
      hideEmpty
      alignRight
      display={<span className="flex items-center gap-1"><Globe size={16} className="max-[359px]:hidden" /> {current.short}</span>}
      buttonClassName="flex items-center gap-1 rounded-full bg-dex-red-dark px-2.5 py-1.5 text-sm font-bold text-white hover:bg-black/30"
    />
  );
};

export default LanguagePicker;
