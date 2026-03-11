declare const _default: () => {
    app: {
        port: number;
        nodeEnv: string;
        frontendUrl: string;
    };
    database: {
        url: string | undefined;
    };
    jwt: {
        accessSecret: string | undefined;
        refreshSecret: string | undefined;
        accessExpiry: string;
        refreshExpiry: string;
    };
    google: {
        clientId: string | undefined;
        clientSecret: string | undefined;
        callbackUrl: string | undefined;
    };
    redis: {
        url: string;
    };
    cloudinary: {
        cloudName: string | undefined;
        apiKey: string | undefined;
        apiSecret: string | undefined;
    };
    stripe: {
        secretKey: string | undefined;
        webhookSecret: string | undefined;
        platformFeePercent: number;
    };
    flutterwave: {
        secretKey: string | undefined;
        webhookHash: string | undefined;
    };
    firebase: {
        projectId: string | undefined;
        privateKey: string | undefined;
        clientEmail: string | undefined;
    };
    email: {
        user: string | undefined;
        password: string | undefined;
        from: string;
    };
    sentry: {
        dsn: string | undefined;
    };
};
export default _default;
