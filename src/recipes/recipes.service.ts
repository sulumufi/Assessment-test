import { Injectable, NotFoundException } from '@nestjs/common';
import * as Data from '../supporting-files/data-access';
import * as Helpers from '../supporting-files/helpers';

type OptimizeOptions = {
  servings?: number;
  excludeAllergens?: string[];
  budgetMax?: number;
};

@Injectable()
export class RecipesService {
  getCheapestConfigWithNutrition(recipeId: string) {
    const recipe = Data.getCheapestConfigWithNutrition(recipeId);

    return {
      recipeId,
      cheapest: true,
      nutrition: { energy_kj: 0 },
      recipe: recipe,
    };
  }

  optimizeWithNutrition(recipeId: string, opts: OptimizeOptions) {
    const recipe = (Data as any).getRecipeById?.(recipeId);
    if (!recipe) throw new NotFoundException('Recipe not found');
    return { recipeId, opts, config: {}, nutrition: {}, note: 'Implement me' };
  }

  searchIngredients(q: string) {
    const all = (Data as any).getIngredients?.() ?? [];
    const needle = q.toLowerCase();
    return all
      .filter((i: any) => i.name?.toLowerCase().includes(needle))
      .slice(0, 25);
  }
}
