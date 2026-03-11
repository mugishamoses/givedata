import { PrismaService } from '../../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from '@prisma-client';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<{
        id: string;
        email: string;
        role: Role;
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
        role: Role;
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
    update(id: string, dto: UpdateUserDto): Promise<{
        id: string;
        email: string;
        role: Role;
        name: string;
        phoneNumber: string | null;
        avatarUrl: string | null;
        isVerified: boolean;
        updatedAt: Date;
    }>;
}
