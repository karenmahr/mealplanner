import Link from 'next/link';

import {
  addWeeks,
  formatWeekRange,
  getCurrentWeekStartDate,
} from '@/lib/planner-week';

type WeekNavigationProps = {
  weekStartDate: string;
};

export default function WeekNavigation({ weekStartDate }: WeekNavigationProps) {
  const previousWeek = addWeeks(weekStartDate, -1);
  const nextWeek = addWeeks(weekStartDate, 1);
  const currentWeek = getCurrentWeekStartDate();
  const isCurrentWeek = weekStartDate === currentWeek;
  const linkClassName = 'button-base button-secondary';

  return (
    <nav
      aria-label="Week navigation"
      className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-stone-200 bg-stone-50 p-3 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
    >
      <Link
        className={`${linkClassName} order-1 sm:order-none`}
        href={`/planner?week=${previousWeek}`}
      >
        Previous week
      </Link>
      <p className="order-3 col-span-2 py-2 text-center text-sm font-semibold text-[#1F2937] sm:order-none sm:min-w-40 sm:flex-1">
        Week of {formatWeekRange(weekStartDate)}
      </p>
      {isCurrentWeek ? (
        <span className="button-base order-4 col-span-2 bg-[#edf7ef] text-[#245a33] sm:order-none sm:col-auto">
          Current week
        </span>
      ) : (
        <Link
          className={`${linkClassName} order-4 col-span-2 sm:order-none sm:col-auto`}
          href="/planner"
        >
          Current week
        </Link>
      )}
      <Link
        className={`${linkClassName} order-2 sm:order-none`}
        href={`/planner?week=${nextWeek}`}
      >
        Next week
      </Link>
    </nav>
  );
}
