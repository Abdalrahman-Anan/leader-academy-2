import type {Locale} from '@/i18n/routing';

const arabicMonths = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const englishMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatWeekRange(start: Date, locale: Locale) {
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  if (locale === 'ar') {
    return `${start.getDate()} ${arabicMonths[start.getMonth()]} – ${end.getDate()} ${arabicMonths[end.getMonth()]}`;
  }
  return `${start.getDate()} ${englishMonths[start.getMonth()]} – ${end.getDate()} ${englishMonths[end.getMonth()]}`;
}

export function dayLabel(index: number, locale: Locale) {
  const english = ['SAT', 'SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI'];
  const arabic = ['سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'];
  return locale === 'ar' ? arabic[index] : english[index];
}
