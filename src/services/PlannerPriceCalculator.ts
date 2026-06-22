import {
  colorOptions,
  coverOptions,
  extraOptions,
  formatOptions,
  getOptionById,
  paperOptions,
} from '../data/plannerCatalog';
import type { PlannerConfig, PlannerType, PriceBreakdown } from '../types/Planner';

export interface PriceCalculator {
  calculate: (
    plannerType: PlannerType,
    config: PlannerConfig,
  ) => PriceBreakdown;
}

export class PlannerPriceCalculator implements PriceCalculator {
  private includedPages = 120;

  private pageStep = 20;

  private pageStepPrice = 60;

  calculate(plannerType: PlannerType, config: PlannerConfig): PriceBreakdown {
    const cover = getOptionById(coverOptions, config.coverId).price;
    const color = getOptionById(colorOptions, config.colorId).price;
    const format = getOptionById(formatOptions, config.formatId).price;
    const paper = getOptionById(paperOptions, config.paperId).price;
    const pages = this.calculatePagePrice(config.pages);
    const extras = extraOptions
      .filter((extra) => config.extraIds.includes(extra.id))
      .reduce((sum, extra) => sum + extra.price, 0);

    return {
      base: plannerType.basePrice,
      cover,
      color,
      format,
      pages,
      paper,
      extras,
      total:
        plannerType.basePrice + cover + color + format + pages + paper + extras,
    };
  }

  private calculatePagePrice(pages: number) {
    const extraPages = Math.max(0, pages - this.includedPages);

    return Math.ceil(extraPages / this.pageStep) * this.pageStepPrice;
  }
}

export const plannerPriceCalculator = new PlannerPriceCalculator();
