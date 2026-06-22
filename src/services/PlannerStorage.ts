import type { StoredPlanner } from '../types/Planner';

export interface UserPlannerRepository {
  getForUser: (userId: number) => StoredPlanner[];
  saveForUser: (userId: number, planner: StoredPlanner) => StoredPlanner[];
  removeForUser: (userId: number, plannerId: string) => StoredPlanner[];
}

export class PlannerStorage implements UserPlannerRepository {
  private storagePrefix = 'plannercraft_saved_planners';

  getForUser(userId: number): StoredPlanner[] {
    const storedValue = localStorage.getItem(this.getStorageKey(userId));

    if (!storedValue) {
      return [];
    }

    try {
      return JSON.parse(storedValue) as StoredPlanner[];
    } catch {
      localStorage.removeItem(this.getStorageKey(userId));
      return [];
    }
  }

  saveForUser(userId: number, planner: StoredPlanner): StoredPlanner[] {
    const nextPlanners = [planner, ...this.getForUser(userId)];
    localStorage.setItem(this.getStorageKey(userId), JSON.stringify(nextPlanners));

    return nextPlanners;
  }

  removeForUser(userId: number, plannerId: string): StoredPlanner[] {
    const nextPlanners = this.getForUser(userId).filter(
      (planner) => planner.id !== plannerId,
    );
    localStorage.setItem(this.getStorageKey(userId), JSON.stringify(nextPlanners));

    return nextPlanners;
  }

  private getStorageKey(userId: number) {
    return `${this.storagePrefix}_${userId}`;
  }
}

export const plannerStorage = new PlannerStorage();
