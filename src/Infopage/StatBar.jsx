import Name from '../i18n/Name';
import { formatName } from '../Utility/Utlity';

const colorFor = (value) => {
  if (value < 60) return 'bg-dex-red';
  if (value < 90) return 'bg-dex-yellow';
  if (value < 120) return 'bg-dex-green';
  return 'bg-dex-blue';
};

export const StatBar = ({ name, value, maxValue = 255 }) => (
  <div className="grid grid-cols-[6.5rem_2.5rem_1fr] sm:grid-cols-[8.5rem_3rem_1fr] items-center gap-2">
    <span className="text-sm font-semibold text-neutral-700 capitalize"><Name resource="stat" id={name} fallback={formatName(name)} /></span>
    <span className="text-right text-sm font-bold text-dex-ink">{value}</span>
    <div className="h-3 w-full overflow-hidden rounded-full bg-dex-panel">
      <div
        className={`h-full rounded-full transition-all duration-500 ${colorFor(value)}`}
        style={{ width: `${Math.min((value / maxValue) * 100, 100)}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin="0"
        aria-valuemax={maxValue}
        aria-label={`${formatName(name)} stat: ${value}`}
      />
    </div>
  </div>
);
