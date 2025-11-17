import { Controller, Get, Post, Param, Query, Body, UseGuards, UseInterceptors, UseFilters } from '@nestjs/common';
import { ApiSecurity, ApiTags } from '@nestjs/swagger';
import { RecipesService } from './recipes.service';
import { OptimizeRecipeDto } from './dto/optimize-recipe.dto';
import { QueryRecipeDto } from './dto/query-recipe.dto';
import { ApiKeyGuard } from '../common/api-key.guard';
import { LoggingInterceptor } from '../common/logging.interceptor';
import { HttpAllExceptionFilter } from '../common/http-exception.filter';

@ApiTags('recipes')
@ApiSecurity('api-key')
@UseGuards(ApiKeyGuard)
@UseInterceptors(LoggingInterceptor)
@UseFilters(HttpAllExceptionFilter)
@Controller()
export class RecipesController {
  constructor(private readonly svc: RecipesService) {}

  @Get('health')
  health() { return { ok: true }; }

  @Get('recipes/:id/cheapest')
  cheapest(@Param('id') id: string) {
    return this.svc.getCheapestConfigWithNutrition(id);
  }

  @Post('recipes/:id/optimize')
  optimize(@Param('id') id: string, @Body() dto: OptimizeRecipeDto) {
    return this.svc.optimizeWithNutrition(id, dto);
  }

  @Get('ingredients/search')
  search(@Query() q: QueryRecipeDto) {
    return this.svc.searchIngredients(q.q);
  }
}
