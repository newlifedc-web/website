import { describe, expect, it } from 'vitest';
import {
  badge,
  capitalize,
  clock,
  longDate,
  nextSunday,
  plainDate,
  startKey,
} from '../../src/lib/dates';

const day = (text: string) => new Date(`${text}T00:00:00Z`);

describe('longDate', () => {
  it('writes one day with its weekday', () => {
    expect(longDate('en', day('2027-01-15'))).toBe('Friday, January 15, 2027');
    expect(longDate('ru', day('2027-01-15'))).toBe('пятница, 15 января 2027');
  });

  it('writes several days as a range', () => {
    expect(longDate('en', day('2027-08-01'), day('2027-08-06'))).toBe('August 1–6, 2027');
    expect(longDate('ru', day('2027-08-01'), day('2027-08-06'))).toBe('1–6 августа 2027');
  });
});

describe('badge', () => {
  it('gives the day and a three-letter month', () => {
    expect(badge('en', day('2027-01-15'))).toEqual({ day: '15', month: 'Jan' });
    expect(badge('ru', day('2027-01-15'))).toEqual({ day: '15', month: 'янв' });
  });

  it('joins days only inside one month', () => {
    expect(badge('en', day('2027-08-01'), day('2027-08-06')).day).toBe('1–6');
    expect(badge('en', day('2027-08-30'), day('2027-09-02')).day).toBe('30');
  });
});

describe('clock', () => {
  it.each([
    ['00:15', '12:15 am'],
    ['11:00', '11:00 am'],
    ['12:45', '12:45 pm'],
    ['18:00', '6:00 pm'],
  ])('%s is %s in English', (time, expected) => {
    expect(clock('en', time)).toBe(expected);
    expect(clock('ru', time)).toBe(time);
  });
});

it.each([
  ['2027-01-04T15:00:00Z', '2027-01-10'], // Monday
  ['2027-01-03T15:00:00Z', '2027-01-03'], // Sunday itself
  ['2027-01-04T03:00:00Z', '2027-01-03'], // still Sunday evening in Virginia
])('next Sunday after %s is %s', (now, sunday) => {
  expect(nextSunday(new Date(now)).toISOString().slice(0, 10)).toBe(sunday);
});

it('starts a line with a capital letter', () => {
  expect(capitalize('пятница, 15 января')).toBe('Пятница, 15 января');
});

it('writes a date without the weekday', () => {
  expect(plainDate('en', day('2026-12-28'))).toBe('December 28, 2026');
  expect(plainDate('ru', day('2026-12-28'))).toBe('28 декабря 2026');
});

it('writes Ukrainian dates', () => {
  expect(longDate('uk', day('2027-08-01'), day('2027-08-06'))).toBe('1–6 серпня 2027');
  expect(plainDate('uk', day('2026-12-28'))).toBe('28 грудня 2026');
  expect(badge('uk', day('2027-01-15'))).toEqual({ day: '15', month: 'січ' });
});

it('orders events by day, then by time', () => {
  const keys = [
    startKey(day('2027-01-17'), '18:00'),
    startKey(day('2027-01-17'), '9:30'),
    startKey(day('2027-01-17')),
    startKey(day('2026-12-31'), '21:00'),
  ];
  expect(keys.sort()).toEqual([
    '2026-12-31T21:00',
    '2027-01-17T00:00',
    '2027-01-17T09:30',
    '2027-01-17T18:00',
  ]);
});
