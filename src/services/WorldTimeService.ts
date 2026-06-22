import type { BusinessTimeInfo } from '../types/Planner';

interface WorldTimeApiResponse {
  abbreviation: string;
  datetime: string;
  dst: boolean;
  timezone: string;
  utc_offset: string;
  week_number: number;
}

export interface WorldTimeProvider {
  getTimeInfo: (timezone: string) => Promise<BusinessTimeInfo>;
}

export class WorldTimeService implements WorldTimeProvider {
  private apiBaseUrl = 'https://worldtimeapi.org/api/timezone';

  async getTimeInfo(timezone: string): Promise<BusinessTimeInfo> {
    try {
      const response = await fetch(
        `${this.apiBaseUrl}/${encodeURIComponent(timezone)}`,
      );

      if (!response.ok) {
        throw new Error('Vremenska zona trenutno nije dostupna.');
      }

      const timeInfo = (await response.json()) as WorldTimeApiResponse;

      return {
        abbreviation: timeInfo.abbreviation,
        datetime: timeInfo.datetime,
        dst: timeInfo.dst,
        timezone: timeInfo.timezone,
        utcOffset: timeInfo.utc_offset,
        weekNumber: timeInfo.week_number,
      };
    } catch {
      return this.getFallbackTimeInfo(timezone);
    }
  }

  private getFallbackTimeInfo(timezone: string): BusinessTimeInfo {
    const now = new Date();

    return {
      abbreviation: this.getTimezoneAbbreviation(timezone, now),
      datetime: now.toISOString(),
      dst: false,
      timezone,
      utcOffset: this.getUtcOffset(timezone, now),
      weekNumber: this.getIsoWeekNumber(now),
    };
  }

  private getTimezoneAbbreviation(timezone: string, date: Date) {
    return (
      new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        timeZoneName: 'short',
      })
        .formatToParts(date)
        .find((part) => part.type === 'timeZoneName')?.value ?? timezone
    );
  }

  private getUtcOffset(timezone: string, date: Date) {
    const zonedParts = new Intl.DateTimeFormat('en-US', {
      day: '2-digit',
      hour: '2-digit',
      hour12: false,
      minute: '2-digit',
      month: '2-digit',
      second: '2-digit',
      timeZone: timezone,
      year: 'numeric',
    }).formatToParts(date);

    const getPart = (type: string) =>
      Number(zonedParts.find((part) => part.type === type)?.value ?? 0);
    const zonedTime = Date.UTC(
      getPart('year'),
      getPart('month') - 1,
      getPart('day'),
      getPart('hour'),
      getPart('minute'),
      getPart('second'),
    );
    const offsetMinutes = Math.round((zonedTime - date.getTime()) / 60000);
    const sign = offsetMinutes >= 0 ? '+' : '-';
    const absoluteMinutes = Math.abs(offsetMinutes);
    const hours = String(Math.floor(absoluteMinutes / 60)).padStart(2, '0');
    const minutes = String(absoluteMinutes % 60).padStart(2, '0');

    return `${sign}${hours}:${minutes}`;
  }

  private getIsoWeekNumber(date: Date) {
    const targetDate = new Date(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
    );
    const dayNumber = targetDate.getUTCDay() || 7;
    targetDate.setUTCDate(targetDate.getUTCDate() + 4 - dayNumber);
    const yearStart = new Date(Date.UTC(targetDate.getUTCFullYear(), 0, 1));

    return Math.ceil(
      ((targetDate.getTime() - yearStart.getTime()) / 86400000 + 1) / 7,
    );
  }
}

export const worldTimeService = new WorldTimeService();
