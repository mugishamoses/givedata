import { ProductCategory } from '@prisma-client';
export declare class CreateProductDto {
    name: string;
    description?: string;
    category: ProductCategory;
    pricePerUnit: number;
    unit: string;
    quantityAvailable: number;
    minimumOrder?: number;
    images?: string[];
    tags?: string[];
}
