import type { PlannerHoliday } from '../types/Planner';

export interface PublicHolidayApiItem {
  date: string;
  localName: string;
  name: string;
}

export interface HolidayProvider {
  getSerbianHolidays: (year: number) => Promise<PlannerHoliday[]>;
}

export class PublicHolidayService implements HolidayProvider {
  private apiBaseUrl = 'https://date.nager.at/api/v3/PublicHolidays';

  async getSerbianHolidays(year: number): Promise<PlannerHoliday[]> {
    const response = await fetch(`${this.apiBaseUrl}/${year}/RS`);

    if (!response.ok) {
      throw new Error('Praznici nisu dostupni.');
    }

    const holidays = (await response.json()) as PublicHolidayApiItem[];

    return holidays.map((holiday) => ({
      date: holiday.date,
      localName: holiday.localName,
      name: holiday.name,
    }));
  }
}

export const publicHolidayService = new PublicHolidayService();
