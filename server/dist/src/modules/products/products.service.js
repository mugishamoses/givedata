"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const product_query_dto_1 = require("./dto/product-query.dto");
const _prisma_client_1 = require("../../../generated/prisma/client");
const ioredis_1 = require("ioredis");
const FEATURED_CACHE_KEY = 'products:featured';
const FEATURED_CACHE_TTL = 300;
let ProductsService = class ProductsService {
    constructor(prisma) {
        this.prisma = prisma;
        this.redis = new ioredis_1.Redis(process.env.REDIS_URL || 'redis://localhost:6379');
    }
    async create(farmerId, dto) {
        return this.prisma.product.create({
            data: {
                farmerId,
                name: dto.name,
                description: dto.description,
                category: dto.category,
                pricePerUnit: dto.pricePerUnit,
                unit: dto.unit,
                quantityAvailable: dto.quantityAvailable,
                minimumOrder: dto.minimumOrder ?? 1,
                images: dto.images ?? [],
                tags: dto.tags ?? [],
                status: _prisma_client_1.ListingStatus.DRAFT,
            },
        });
    }
    async search(query) {
        const { q, category, sort, minPrice, maxPrice, inStock, page = 1, limit = 20, } = query;
        const skip = (page - 1) * limit;
        const where = {
            status: inStock
                ? _prisma_client_1.ListingStatus.ACTIVE
                : { in: [_prisma_client_1.ListingStatus.ACTIVE, _prisma_client_1.ListingStatus.OUT_OF_STOCK] },
            ...(category && { category }),
            ...(minPrice !== undefined && { pricePerUnit: { gte: minPrice } }),
            ...(maxPrice !== undefined && {
                pricePerUnit: {
                    ...(minPrice !== undefined ? { gte: minPrice } : {}),
                    lte: maxPrice,
                },
            }),
            ...(q && {
                OR: [
                    { name: { contains: q, mode: 'insensitive' } },
                    { description: { contains: q, mode: 'insensitive' } },
                    { tags: { hasSome: [q.toLowerCase()] } },
                ],
            }),
        };
        const orderBy = this.buildOrderBy(sort);
        const [items, total] = await Promise.all([
            this.prisma.product.findMany({
                where,
                orderBy,
                skip,
                take: limit,
                include: {
                    farmer: {
                        select: {
                            id: true,
                            name: true,
                            avatarUrl: true,
                            farmerProfile: {
                                select: { farmName: true, farmLocation: true, rating: true },
                            },
                        },
                    },
                },
            }),
            this.prisma.product.count({ where }),
        ]);
        return {
            items,
            meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    async findFeatured() {
        const cached = await this.redis.get(FEATURED_CACHE_KEY);
        if (cached)
            return JSON.parse(cached);
        const products = await this.prisma.product.findMany({
            where: { status: _prisma_client_1.ListingStatus.ACTIVE },
            orderBy: [{ viewCount: 'desc' }, { createdAt: 'desc' }],
            take: 12,
            include: {
                farmer: {
                    select: {
                        id: true,
                        name: true,
                        avatarUrl: true,
                        farmerProfile: {
                            select: { farmName: true, rating: true, farmLocation: true },
                        },
                    },
                },
            },
        });
        await this.redis.setex(FEATURED_CACHE_KEY, FEATURED_CACHE_TTL, JSON.stringify(products));
        return products;
    }
    async autocomplete(q) {
        const cacheKey = `products:autocomplete:${q.toLowerCase()}`;
        const cached = await this.redis.get(cacheKey);
        if (cached)
            return JSON.parse(cached);
        const products = await this.prisma.product.findMany({
            where: {
                status: _prisma_client_1.ListingStatus.ACTIVE,
                name: { contains: q, mode: 'insensitive' },
            },
            select: { name: true },
            take: 10,
        });
        const suggestions = [...new Set(products.map((p) => p.name))];
        await this.redis.setex(cacheKey, 60, JSON.stringify(suggestions));
        return suggestions;
    }
    async findOne(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: {
                farmer: {
                    select: {
                        id: true,
                        name: true,
                        avatarUrl: true,
                        farmerProfile: true,
                    },
                },
            },
        });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        this.prisma.product
            .update({ where: { id }, data: { viewCount: { increment: 1 } } })
            .catch(() => { });
        return product;
    }
    async findByFarmer(farmerId, status) {
        return this.prisma.product.findMany({
            where: { farmerId, ...(status && { status }) },
            orderBy: { createdAt: 'desc' },
        });
    }
    async update(id, farmerId, dto) {
        await this.verifyOwnership(id, farmerId);
        await this.invalidateFeaturedCache();
        return this.prisma.product.update({ where: { id }, data: dto });
    }
    async updateStatus(id, farmerId, dto) {
        await this.verifyOwnership(id, farmerId);
        const data = { status: dto.status };
        if (dto.status === _prisma_client_1.ListingStatus.ACTIVE) {
            data.expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        }
        await this.invalidateFeaturedCache();
        return this.prisma.product.update({ where: { id }, data });
    }
    async renew(id, farmerId) {
        const product = await this.verifyOwnership(id, farmerId);
        if (product.status !== _prisma_client_1.ListingStatus.EXPIRED) {
            throw new common_1.ForbiddenException('Only expired listings can be renewed');
        }
        return this.prisma.product.update({
            where: { id },
            data: {
                status: _prisma_client_1.ListingStatus.ACTIVE,
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        });
    }
    async remove(id, farmerId) {
        await this.verifyOwnership(id, farmerId);
        await this.prisma.product.update({
            where: { id },
            data: { status: _prisma_client_1.ListingStatus.EXPIRED },
        });
        return { message: 'Listing removed' };
    }
    async verifyOwnership(id, farmerId) {
        const product = await this.prisma.product.findUnique({ where: { id } });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        if (product.farmerId !== farmerId)
            throw new common_1.ForbiddenException('Not your listing');
        return product;
    }
    buildOrderBy(sort) {
        switch (sort) {
            case product_query_dto_1.ProductSortBy.PRICE_ASC:
                return { pricePerUnit: 'asc' };
            case product_query_dto_1.ProductSortBy.PRICE_DESC:
                return { pricePerUnit: 'desc' };
            case product_query_dto_1.ProductSortBy.RATING:
                return { viewCount: 'desc' };
            case product_query_dto_1.ProductSortBy.NEWEST:
            default:
                return { createdAt: 'desc' };
        }
    }
    async invalidateFeaturedCache() {
        await this.redis.del(FEATURED_CACHE_KEY);
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map