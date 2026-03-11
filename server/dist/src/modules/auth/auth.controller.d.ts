import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterBuyerDto } from './dto/register-buyer.dto';
import { RegisterFarmerDto } from './dto/register-farmer.dto';
import { CompleteFarmerProfileDto } from './dto/complete-farmer-profile.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { JwtPayload, JwtRefreshPayload } from '../../common/types/jwt-payload.type';
import { Role } from '@prisma-client';
import { ConfigService } from '@nestjs/config';
export declare class AuthController {
    private authService;
    private configService;
    constructor(authService: AuthService, configService: ConfigService);
    registerBuyer(dto: RegisterBuyerDto): Promise<import("./auth.service").AuthTokens>;
    registerFarmer(dto: RegisterFarmerDto): Promise<import("./auth.service").AuthTokens>;
    completeFarmerProfile(user: JwtPayload, dto: CompleteFarmerProfileDto): Promise<{
        message: string;
    }>;
    login(dto: LoginDto): Promise<import("./auth.service").AuthTokens>;
    googleAuth(): void;
    googleCallback(req: Request, res: Response): Promise<void>;
    refresh(user: JwtRefreshPayload): Promise<import("./auth.service").AuthTokens>;
    logout(user: JwtPayload, req: Request): Promise<{
        message: string;
    }>;
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        message: string;
    }>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        message: string;
    }>;
    verifyEmail(token: string): Promise<{
        message: string;
    }>;
    getMe(user: JwtPayload): Promise<{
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
            id: string;
            createdAt: Date;
            updatedAt: Date;
            preferences: string[];
            location: string | null;
            userId: string;
        } | null;
    }>;
}
