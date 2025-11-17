import { IsInt, Min, IsOptional, IsArray, IsString, IsNumber } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class OptimizeRecipeDto {
  @ApiPropertyOptional()
  @IsOptional() @IsInt() @Min(1)
  servings?: number;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional() @IsArray() @IsString({ each: true })
  excludeAllergens?: string[];

  @ApiPropertyOptional()
  @IsOptional() @IsNumber()
  budgetMax?: number;
}
