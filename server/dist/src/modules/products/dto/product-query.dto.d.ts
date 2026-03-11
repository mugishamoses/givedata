import { ProductCategory } from '@prisma-client';
export declare enum ProductSortBy {
    NEWEST = "newest",
    PRICE_ASC = "price_asc",
    PRICE_DESC = "price_desc",
    NEAREST = "nearest",
    RATING = "rating"
}
export declare class ProductQueryDto {
    q?: string;
    category?: ProductCategory;
    sort?: ProductSortBy;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    lat?: number;
    lng?: number;
    page?: number;
    limit?: number;
}
