import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductQueryDto } from './dto/product-query.dto';
import { UpdateProductStatusDto } from './dto/update-status.dto';
import { ListingStatus } from '@prisma-client';
export declare class ProductsService {
    private prisma;
    private redis;
    constructor(prisma: PrismaService);
    create(farmerId: string, dto: CreateProductDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tags: string[];
        farmerId: string;
        description: string | null;
        category: import("@prisma-client").ProductCategory;
        pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
        unit: string;
        quantityAvailable: number;
        minimumOrder: number;
        images: string[];
        status: ListingStatus;
        expiresAt: Date | null;
        viewCount: number;
    }>;
    search(query: ProductQueryDto): Promise<{
        items: ({
            farmer: {
                id: string;
                name: string;
                avatarUrl: string | null;
                farmerProfile: {
                    farmName: string | null;
                    farmLocation: string | null;
                    rating: number;
                } | null;
            };
        } & {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tags: string[];
            farmerId: string;
            description: string | null;
            category: import("@prisma-client").ProductCategory;
            pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
            unit: string;
            quantityAvailable: number;
            minimumOrder: number;
            images: string[];
            status: ListingStatus;
            expiresAt: Date | null;
            viewCount: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findFeatured(): Promise<unknown[]>;
    autocomplete(q: string): Promise<string[]>;
    findOne(id: string): Promise<{
        farmer: {
            id: string;
            name: string;
            avatarUrl: string | null;
            farmerProfile: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                bio: string | null;
                farmName: string | null;
                farmLocation: string | null;
                latitude: number | null;
                longitude: number | null;
                crops: string[];
                tags: string[];
                verificationStatus: string;
                rating: number;
                reviewCount: number;
                completedOrderCount: number;
                profileComplete: boolean;
                userId: string;
            } | null;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tags: string[];
        farmerId: string;
        description: string | null;
        category: import("@prisma-client").ProductCategory;
        pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
        unit: string;
        quantityAvailable: number;
        minimumOrder: number;
        images: string[];
        status: ListingStatus;
        expiresAt: Date | null;
        viewCount: number;
    }>;
    findByFarmer(farmerId: string, status?: ListingStatus): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tags: string[];
        farmerId: string;
        description: string | null;
        category: import("@prisma-client").ProductCategory;
        pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
        unit: string;
        quantityAvailable: number;
        minimumOrder: number;
        images: string[];
        status: ListingStatus;
        expiresAt: Date | null;
        viewCount: number;
    }[]>;
    update(id: string, farmerId: string, dto: UpdateProductDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tags: string[];
        farmerId: string;
        description: string | null;
        category: import("@prisma-client").ProductCategory;
        pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
        unit: string;
        quantityAvailable: number;
        minimumOrder: number;
        images: string[];
        status: ListingStatus;
        expiresAt: Date | null;
        viewCount: number;
    }>;
    updateStatus(id: string, farmerId: string, dto: UpdateProductStatusDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tags: string[];
        farmerId: string;
        description: string | null;
        category: import("@prisma-client").ProductCategory;
        pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
        unit: string;
        quantityAvailable: number;
        minimumOrder: number;
        images: string[];
        status: ListingStatus;
        expiresAt: Date | null;
        viewCount: number;
    }>;
    renew(id: string, farmerId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tags: string[];
        farmerId: string;
        description: string | null;
        category: import("@prisma-client").ProductCategory;
        pricePerUnit: import("@prisma/client-runtime-utils").Decimal;
        unit: string;
        quantityAvailable: number;
        minimumOrder: number;
        images: string[];
        status: ListingStatus;
        expiresAt: Date | null;
        viewCount: number;
    }>;
    remove(id: string, farmerId: string): Promise<{
        message: string;
    }>;
    private verifyOwnership;
    private buildOrderBy;
    private invalidateFeaturedCache;
}
