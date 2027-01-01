import Name from '../i18n/Name';
import { Link } from 'react-router-dom';
import { formatName, getTypeColor } from '../Utility/Utlity';

// `linked` turns each chip into a link to its type page.
const TypeChips = ({ types, linked = false, className = '' }) => (
  <div className={`flex flex-wrap justify-center gap-1.5 ${className}`}>
    {types.map(({ type }) => {
      const style = `rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-white ${getTypeColor(type.name)}`;
      return linked ? (
        <Link key={type.name} to={`/type/${type.name}`} className={`${style} hover:opacity-80`}><Name resource="type" id={type.name} fallback={formatName(type.name)} /></Link>
      ) : (
        <span key={type.name} className={style}><Name resource="type" id={type.name} fallback={formatName(type.name)} /></span>
      );
    })}
  </div>
);

export default TypeChips;
