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
  const linkClassName =
    'rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-[#1F2937] transition hover:border-[#2E6F40] hover:text-[#2E6F40] focus:outline-none focus:ring-2 focus:ring-[#2E6F40] focus:ring-offset-2';

  return (
    <nav
      aria-label="Week navigation"
      className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-stone-50 p-3"
    >
      <Link className={linkClassName} href={`/planner?week=${previousWeek}`}>
        Previous week
      </Link>
      <p className="min-w-40 flex-1 text-center text-sm font-semibold text-[#1F2937]">
        Week of {formatWeekRange(weekStartDate)}
      </p>
      {isCurrentWeek ? (
        <span className="rounded-lg bg-[#2E6F40]/15 px-3 py-2 text-sm font-semibold text-[#1F2937]">
          Current week
        </span>
      ) : (
        <Link className={linkClassName} href="/planner">
          Current week
        </Link>
      )}
      <Link className={linkClassName} href={`/planner?week=${nextWeek}`}>
        Next week
      </Link>
    </nav>
  );
}
