import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { JwtPayload } from '../../common/types/jwt-payload.type';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    create(user: JwtPayload, dto: CreateReviewDto): Promise<{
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
