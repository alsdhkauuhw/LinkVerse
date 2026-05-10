interface SolarTerm {
  name: string;
  nameJP: string;
  month: number;
  day: number;
}

const SOLAR_TERMS: SolarTerm[] = [
  { name: '小寒', nameJP: 'しょうかん', month: 1, day: 5 },
  { name: '大寒', nameJP: 'だいかん', month: 1, day: 20 },
  { name: '立春', nameJP: 'りっしゅん', month: 2, day: 4 },
  { name: '雨水', nameJP: 'うすい', month: 2, day: 19 },
  { name: '惊蛰', nameJP: 'けいちつ', month: 3, day: 5 },
  { name: '春分', nameJP: 'しゅんぶん', month: 3, day: 20 },
  { name: '清明', nameJP: 'せいめい', month: 4, day: 4 },
  { name: '谷雨', nameJP: 'こくう', month: 4, day: 20 },
  { name: '立夏', nameJP: 'りっか', month: 5, day: 5 },
  { name: '小满', nameJP: 'しょうまん', month: 5, day: 21 },
  { name: '芒种', nameJP: 'ぼうしゅ', month: 6, day: 5 },
  { name: '夏至', nameJP: 'げし', month: 6, day: 21 },
  { name: '小暑', nameJP: 'しょうしょ', month: 7, day: 7 },
  { name: '大暑', nameJP: 'たいしょ', month: 7, day: 22 },
  { name: '立秋', nameJP: 'りっしゅう', month: 8, day: 7 },
  { name: '处暑', nameJP: 'しょしょ', month: 8, day: 23 },
  { name: '白露', nameJP: 'はくろ', month: 9, day: 7 },
  { name: '秋分', nameJP: 'しゅうぶん', month: 9, day: 23 },
  { name: '寒露', nameJP: 'かんろ', month: 10, day: 8 },
  { name: '霜降', nameJP: 'そうこう', month: 10, day: 23 },
  { name: '立冬', nameJP: 'りっとう', month: 11, day: 7 },
  { name: '小雪', nameJP: 'しょうせつ', month: 11, day: 22 },
  { name: '大雪', nameJP: 'たいせつ', month: 12, day: 7 },
  { name: '冬至', nameJP: 'とうじ', month: 12, day: 22 },
];

export function getCurrentSolarTerm(date: Date): { current: SolarTerm; next: SolarTerm; daysToNext: number } {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  let currentIdx = 0;
  for (let i = SOLAR_TERMS.length - 1; i >= 0; i--) {
    const t = SOLAR_TERMS[i];
    if (month > t.month || (month === t.month && day >= t.day)) {
      currentIdx = i;
      break;
    }
  }

  const nextIdx = (currentIdx + 1) % SOLAR_TERMS.length;
  const next = SOLAR_TERMS[nextIdx];

  const nextDate = new Date(date.getFullYear(), next.month - 1, next.day);
  if (nextDate <= date) nextDate.setFullYear(nextDate.getFullYear() + 1);
  const daysToNext = Math.ceil((nextDate.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  return {
    current: SOLAR_TERMS[currentIdx],
    next,
    daysToNext,
  };
}

interface Festival {
  name: string;
  nameEN: string;
  month: number;
  day: number;
  type: 'chinese' | 'japanese' | 'international';
}

const FESTIVALS: Festival[] = [
  { name: '元旦', nameEN: 'New Year', month: 1, day: 1, type: 'international' },
  { name: '情人节', nameEN: "Valentine's Day", month: 2, day: 14, type: 'international' },
  { name: '女儿节', nameEN: 'Hinamatsuri', month: 3, day: 3, type: 'japanese' },
  { name: '白色情人节', nameEN: 'White Day', month: 3, day: 14, type: 'japanese' },
  { name: '愚人节', nameEN: "April Fools'", month: 4, day: 1, type: 'international' },
  { name: '劳动节', nameEN: 'Labour Day', month: 5, day: 1, type: 'international' },
  { name: '母亲节', nameEN: "Mother's Day", month: 5, day: 11, type: 'international' },
  { name: '儿童节', nameEN: "Children's Day", month: 6, day: 1, type: 'international' },
  { name: '七夕', nameEN: 'Tanabata', month: 7, day: 7, type: 'japanese' },
  { name: '盂兰盆节', nameEN: 'Obon', month: 8, day: 15, type: 'japanese' },
  { name: '教师节', nameEN: "Teachers' Day", month: 9, day: 10, type: 'chinese' },
  { name: '国庆节', nameEN: 'National Day', month: 10, day: 1, type: 'chinese' },
  { name: '万圣节', nameEN: 'Halloween', month: 10, day: 31, type: 'international' },
  { name: '光棍节', nameEN: 'Singles Day', month: 11, day: 11, type: 'chinese' },
  { name: '平安夜', nameEN: 'Christmas Eve', month: 12, day: 24, type: 'international' },
  { name: '圣诞节', nameEN: 'Christmas', month: 12, day: 25, type: 'international' },
  { name: '大晦日', nameEN: "New Year's Eve", month: 12, day: 31, type: 'japanese' },
];

export function getUpcomingFestivals(date: Date, count: number = 3): Array<Festival & { daysUntil: number }> {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const withDays = FESTIVALS.map(f => {
    let festDate = new Date(date.getFullYear(), f.month - 1, f.day);
    if (festDate < date) festDate.setFullYear(festDate.getFullYear() + 1);
    const daysUntil = Math.ceil((festDate.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    return { ...f, daysUntil };
  });

  withDays.sort((a, b) => a.daysUntil - b.daysUntil);

  const today = FESTIVALS.find(f => f.month === month && f.day === day);
  if (today) {
    return [{ ...today, daysUntil: 0 }, ...withDays.filter(f => f.daysUntil > 0).slice(0, count - 1)];
  }

  return withDays.slice(0, count);
}

const WEEKDAY_JP = ['日', '月', '火', '水', '木', '金', '土'];
const WEEKDAY_CN = ['日', '一', '二', '三', '四', '五', '六'];

export function formatDateInfo(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = date.getDay();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  return {
    year,
    month: String(month).padStart(2, '0'),
    day: String(day).padStart(2, '0'),
    weekdayJP: WEEKDAY_JP[weekday],
    weekdayCN: `星期${WEEKDAY_CN[weekday]}`,
    weekdayEN: date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase(),
    time: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
    timeShort: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    monthEN: date.toLocaleDateString('en-US', { month: 'long' }).toUpperCase(),
    iso: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
  };
}
