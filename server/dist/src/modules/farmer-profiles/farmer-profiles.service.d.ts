import { PrismaService } from '../../prisma/prisma.service';
import { UpdateFarmerProfileDto } from './dto/update-farmer-profile.dto';
export declare class FarmerProfilesService {
    private prisma;
    constructor(prisma: PrismaService);
    findPublicProfile(userId: string): Promise<{
        activeListingCount: number;
        user: {
            id: string;
            name: string;
            avatarUrl: string | null;
            createdAt: Date;
        };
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
    }>;
    getFeatured(): Promise<({
        user: {
            id: string;
            name: string;
            avatarUrl: string | null;
        };
    } & {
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
    })[]>;
    update(userId: string, dto: UpdateFarmerProfileDto): Promise<{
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
    }>;
}
