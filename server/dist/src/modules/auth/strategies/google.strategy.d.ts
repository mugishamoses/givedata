import { ConfigService } from '@nestjs/config';
import { Strategy, StrategyOptions, VerifyCallback } from 'passport-google-oauth20';
export interface GoogleUser {
    googleId: string;
    email: string;
    name: string;
    avatarUrl: string | undefined;
}
interface GoogleProfile {
    id: string;
    displayName: string;
    emails: Array<{
        value: string;
    }>;
    photos: Array<{
        value: string;
    }>;
}
declare const GoogleStrategy_base: new (...args: [options: import("passport-google-oauth20").StrategyOptionsWithRequest] | [options: StrategyOptions] | [options: StrategyOptions] | [options: import("passport-google-oauth20").StrategyOptionsWithRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class GoogleStrategy extends GoogleStrategy_base {
    constructor(configService: ConfigService);
    validate(_accessToken: string, _refreshToken: string, profile: GoogleProfile, done: VerifyCallback): void;
}
export {};
