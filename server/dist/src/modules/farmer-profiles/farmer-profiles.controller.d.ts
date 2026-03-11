import { FarmerProfilesService } from './farmer-profiles.service';
import { UpdateFarmerProfileDto } from './dto/update-farmer-profile.dto';
import { JwtPayload } from '../../common/types/jwt-payload.type';
export declare class FarmerProfilesController {
    private farmerProfilesService;
    constructor(farmerProfilesService: FarmerProfilesService);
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
    getProfile(id: string): Promise<{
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
    updateProfile(user: JwtPayload, dto: UpdateFarmerProfileDto): Promise<{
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
