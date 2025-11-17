import { ProductData, RecipeData, UnitsConversionTable } from './data-raw';
import { GetCostPerBaseUnit, GetNutrientFactInBaseUnits } from './helpers';
import {
  Ingredient,
  Product,
  Recipe,
  UnitOfMeasure,
  UoMName,
  UoMType,
} from './models';
import { ConvertUnits } from './helpers';

/*
 * Given an ingredient, will return a list of all purchasable products for that ingredient
 */
export const GetProductsForIngredient = (ingredient: Ingredient): Product[] => {
  const results = ProductData.filter((product) =>
    product.productName
      .toLowerCase()
      .includes(ingredient.ingredientName.toLowerCase()),
  );
  if (results) return results;
  else
    throw new Error(
      "This error should not occur, did you search for an ingredient that doesn't match any product?",
    );
};

/*
 * Returns all data from the virtual recipes table
 */
export const GetRecipes = (): Recipe[] => {
  console.log(JSON.stringify(RecipeData));
  return RecipeData;
};

export const getRecipeById = (id: string): Recipe | null => {
  const recipes = RecipeData;

  for (const recipe of recipes) {
    if (recipe.recipeName == id) {
      return recipe;
    }
  }
  return null;
};

export const getCheapestConfigWithNutrition = (id: string) => {
  const recipe = getRecipeById(id);

  if (!recipe) {
    return null;
  }
  const recipeName = recipe.recipeName;
  const ingredients = recipe.lineItems;
  const supplierProducts = [];

  let totalCost = 0;

  for (const ingredientItem of ingredients) {
    const ingredientName = ingredientItem.ingredient.ingredientName;

    const ingredient: Ingredient = {
      ingredientName: ingredientName,
    };

    const unitOfMeasure: UnitOfMeasure = ingredientItem.unitOfMeasure;
    console.log('unitOfMeasure---->', unitOfMeasure);

    const productsContainingIngredient = GetProductsForIngredient(ingredient);
    console.log('--->', JSON.stringify(productsContainingIngredient));
    const cheapestAmongproducts = getCheapestAmongProducts(
      productsContainingIngredient,
      unitOfMeasure,
    );

    totalCost = totalCost + cheapestAmongproducts.cheapest;
    supplierProducts.push({
      supplierProducts: cheapestAmongproducts.cheapestProductSupplier,
      cost: cheapestAmongproducts.cheapest,
      product: cheapestAmongproducts.cheapestProduct,
      requiredUnits: cheapestAmongproducts.requiredUnits,
      requiredUnitsInGrams: cheapestAmongproducts.requiredUnitsInGrams,
    });
  }

  console.log('totalCost', totalCost);
  console.log('supplierProducts', supplierProducts);

  const nutrientsAtCheapestCost: { [key: string]: any } = {};

  for (const item of supplierProducts) {
    const product = item.product;

    for (const nutrientFact of product.nutrientFacts) {
      const nutrientName = nutrientFact.nutrientName;

      // Normalize to base units (per 100g)
      const normalized = GetNutrientFactInBaseUnits(nutrientFact);
      const nutrientPer100g = normalized.quantityAmount.uomAmount;

      // Initialize if doesn't exist
      if (!nutrientsAtCheapestCost[nutrientName]) {
        nutrientsAtCheapestCost[nutrientName] = {
          nutrientName: nutrientName,
          quantityAmount: {
            uomAmount: 0,
            uomName: UoMName.grams,
            uomType: UoMType.mass,
          },
          quantityPer: {
            uomAmount: 100,
            uomName: UoMName.grams,
            uomType: UoMType.mass,
          },
        };
      }

      // Add this product's nutrition to the total
      nutrientsAtCheapestCost[nutrientName].quantityAmount.uomAmount += nutrientPer100g;
    }
  }

  console.log(
    JSON.stringify({
      [recipeName]: {
        cheapestCost: totalCost,
        nutrientsAtCheapestCost: nutrientsAtCheapestCost,
        supplierProducts: supplierProducts,
      },
    }),
  );

  return {
    [recipeName]: {
      cheapestCost: totalCost,
      nutrientsAtCheapestCost: nutrientsAtCheapestCost,
      supplierProducts: supplierProducts,
    },
  };
};

const getCheapestAmongProducts = (
  products: Product[],
  unitOfMeasure: UnitOfMeasure,
): Product | any => {
  console.log('unitOfMeasure, ------>', unitOfMeasure);

  // console.log('requiredConvertedUnits---->', requiredUnits);

  // console.log('----baseUnit---', baseUnit, 'requiredUnits---->', requiredUnits);

  let cheapest = Number.MAX_SAFE_INTEGER;
  let cheapestProduct = null;
  let cheapestProductSupplier = null;
  let requiredUnits = 0;
  let baseUnit = null;
  for (const product of products) {
    const supplierProductUoM = product.supplierProducts[0].supplierProductUoM;
    let convertedUnits;
    console.log(
      'unitOfMeasure->',
      unitOfMeasure,
      'supplierProductUoM.uomName',
      supplierProductUoM.uomName,
    );
    baseUnit = GetBaseUoM(supplierProductUoM.uomType);

    if (unitOfMeasure.uomType != supplierProductUoM.uomType) {
      console.log('---------not same');
      const intermediateBaseUnit = GetBaseUoM(unitOfMeasure.uomType);
      const step1 = ConvertUnits(
        unitOfMeasure,
        intermediateBaseUnit.uomName,
        intermediateBaseUnit.uomType,
      );
      convertedUnits = ConvertUnits(step1, baseUnit.uomName, baseUnit.uomType);
      // break;
    } else {
      console.log('-------same');
      convertedUnits = ConvertUnits(
        unitOfMeasure,
        baseUnit.uomName,
        baseUnit.uomType,
      );
    }
    requiredUnits = convertedUnits.uomAmount;

    for (const supplierProduct of product.supplierProducts) {
      console.log('supplierProductUoM--->', supplierProductUoM);

      const costPerGivenUnit = supplierProduct.supplierPrice;

      const supplerInBaseUnits = ConvertUnits(
        supplierProduct.supplierProductUoM,
        baseUnit.uomName,
        baseUnit.uomType,
      );

      const givenUnit = supplerInBaseUnits.uomAmount;

      console.log('costPerGivenUnit', costPerGivenUnit);
      console.log('givenUnit', givenUnit);

      const baseUnitAmout = baseUnit.uomAmount;
      const costPerBaseUnit = costPerGivenUnit / (givenUnit / baseUnitAmout);
      console.log(costPerBaseUnit);
      const costOfRequiredProduct =
        (requiredUnits / baseUnitAmout) * costPerBaseUnit;

      console.log('requiredUnits----->>>>', requiredUnits);
      console.log('costOfRequiredProduct--->', costOfRequiredProduct);

      if (costOfRequiredProduct < cheapest) {
        cheapest = costOfRequiredProduct;
        cheapestProduct = product;
        cheapestProductSupplier = supplierProduct;
        requiredUnits = convertedUnits.uomAmount;
      }
    }
  }
  const requestedUOM: UnitOfMeasure = {
    uomAmount: requiredUnits,
    uomName: baseUnit!.uomName,
    uomType: baseUnit!.uomType,
  };
  const nutrientBase = NutrientBaseUoM;
  const requiredUnitsInGrams = ConvertUnits(
    requestedUOM,
    nutrientBase.uomName,
    nutrientBase.uomType,
  );

  return {
    cheapest,
    cheapestProduct,
    cheapestProductSupplier,
    requiredUnits,
    requiredUnitsInGrams: requiredUnitsInGrams.uomAmount,
  };
};

/*
 * Returns all data from the virtual units conversion table
 * You shouldn't need this, if you use the helper functions for converting units
 */
export const GetUnitsData = () => {
  return UnitsConversionTable;
};

/*
 * For a given UoMType, will return a UoM for base measurements
 * You shouldn't need this, if you use the helper functions for converting units
 */
export const GetBaseUoM = (uomType: UoMType): UnitOfMeasure => {
  switch (uomType) {
    case UoMType.whole:
      return {
        uomAmount: 1,
        uomName: UoMName.whole,
        uomType: UoMType.whole,
      };
    case UoMType.mass:
      return {
        uomAmount: 100,
        uomName: UoMName.grams,
        uomType: UoMType.mass,
      };
    case UoMType.volume:
      return {
        uomAmount: 100,
        uomName: UoMName.millilitres,
        uomType: UoMType.volume,
      };
  }
};

/*
 * UoM for base measurements of Nutrients
 * You shouldn't need this, if you use the helper functions for converting units
 */
export const NutrientBaseUoM: UnitOfMeasure = {
  uomAmount: 100,
  uomName: UoMName.grams,
  uomType: UoMType.mass,
};
