import { PrismaService } from '../../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(reviewerId: string, dto: CreateReviewDto): Promise<{
        id: string;
        createdAt: Date;
        rating: number;
        farmerId: string;
        orderId: string;
        reviewerId: string;
        comment: string | null;
    }>;
    findByFarmer(farmerId: string, page?: number, limit?: number): Promise<{
        data: ({
            reviewer: {
                id: string;
                name: string;
                avatarUrl: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            rating: number;
            farmerId: string;
            orderId: string;
            reviewerId: string;
            comment: string | null;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findByOrder(orderId: string): Promise<({
        reviewer: {
            id: string;
            name: string;
            avatarUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        rating: number;
        farmerId: string;
        orderId: string;
        reviewerId: string;
        comment: string | null;
    }) | null>;
}
