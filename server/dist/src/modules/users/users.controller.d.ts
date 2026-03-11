import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtPayload } from '../../common/types/jwt-payload.type';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getProfile(user: JwtPayload): Promise<{
        id: string;
        email: string;
        role: import("../../../generated/prisma/enums").Role;
        name: string;
        phoneNumber: string | null;
        avatarUrl: string | null;
        isVerified: boolean;
        createdAt: Date;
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
        buyerProfile: {
            preferences: string[];
            location: string | null;
        } | null;
    } | {
        ordersCount: number;
        negotiationsCount: number;
        id: string;
        email: string;
        role: import("../../../generated/prisma/enums").Role;
        name: string;
        phoneNumber: string | null;
        avatarUrl: string | null;
        isVerified: boolean;
        createdAt: Date;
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
        buyerProfile: {
            preferences: string[];
            location: string | null;
        } | null;
    }>;
    updateProfile(user: JwtPayload, dto: UpdateUserDto): Promise<{
        id: string;
        email: string;
        role: import("../../../generated/prisma/enums").Role;
        name: string;
        phoneNumber: string | null;
        avatarUrl: string | null;
        isVerified: boolean;
        updatedAt: Date;
    }>;
}
