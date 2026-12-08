import type { CaseEvidence } from '../../shared/case';
import { getInitials } from './noirUtils';

type IconProps = {
  className?: string;
};

export const WaxSealEmblem = ({ className = 'w-14 h-14' }: IconProps) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle
      cx="40"
      cy="40"
      r="36"
      stroke="#c9a24d"
      strokeOpacity="0.45"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    <path
      d="M40 8L46.5 14.5L55.5 12.5L58.5 21.5L67.5 24.5L65.5 33.5L72 40L65.5 46.5L67.5 55.5L58.5 58.5L55.5 67.5L46.5 65.5L40 72L33.5 65.5L24.5 67.5L21.5 58.5L12.5 55.5L14.5 46.5L8 40L14.5 33.5L12.5 24.5L21.5 21.5L24.5 12.5L33.5 14.5L40 8Z"
      fill="#8b2628"
      fillOpacity="0.92"
      stroke="#c9a24d"
      strokeOpacity="0.55"
      strokeWidth="1.2"
    />
    <circle
      cx="40"
      cy="40"
      r="21"
      fill="#6b1b1d"
      stroke="#e2c275"
      strokeOpacity="0.65"
      strokeWidth="1.2"
    />
    <circle
      cx="37"
      cy="37"
      r="8.5"
      stroke="#f3eee3"
      strokeOpacity="0.9"
      strokeWidth="1.8"
    />
    <path
      d="M43.2 43.2L50 50"
      stroke="#e2c275"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const EvidenceCategoryIcon = ({
  category,
  className = 'w-4 h-4',
}: {
  category: CaseEvidence['category'];
  className?: string;
}) => {
  switch (category) {
    case 'physical':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M12 3a7 7 0 0 0-7 7v2M12 3a7 7 0 0 1 7 7v3m-7-7a4 4 0 0 0-4 4v5m4-9a4 4 0 0 1 4 4v6m-4-3v6m-3-3v3m6-2v2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'digital':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="3"
            y="4"
            width="18"
            height="13"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M7 9l2.5 2L7 13m4 0h4M8 20h8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'document':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M7 3h7l5 5v13H7V3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M14 3v5h5M10 12h6M10 16h4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'testimony':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M5 6h14v10H9l-4 4V6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9 10h6M9 13h4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

export const SuspectPortrait = ({
  name,
  index,
  selected,
  culpritHighlight = false,
}: {
  name: string;
  index: number;
  selected?: boolean;
  culpritHighlight?: boolean;
}) => {
  const initials = getInitials(name);
  const ringColor = culpritHighlight
    ? 'border-[#d45153] bg-[#2a1215] text-[#f3eee3]'
    : selected
      ? 'border-[#c9a24d] bg-[#241e12] text-[#e2c275]'
      : 'border-[#f3eee3]/15 bg-[#0c0e13] text-[#d6cec0]';

  return (
    <div
      className={`relative flex items-center justify-center w-12 h-12 rounded-lg border shrink-0 overflow-hidden transition-colors ${ringColor}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="absolute inset-0 w-full h-full opacity-20"
      >
        <circle cx="24" cy="18" r="8" fill="currentColor" />
        <path
          d="M9 44c1.5-8.5 7.5-13 15-13s13.5 4.5 15 13"
          fill="currentColor"
        />
      </svg>
      <span className="relative font-editorial text-sm font-bold tracking-wider">
        {initials}
      </span>
      <span className="absolute bottom-0.5 right-1 font-dossier-mono text-[9px] text-[#7b7568]">
        0{index + 1}
      </span>
    </div>
  );
};

export const MagnifierIcon = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle
      cx="11"
      cy="11"
      r="6.5"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      d="M16 16l4.5 4.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);
