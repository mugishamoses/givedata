import { CloudinaryService } from './cloudinary.service';
export declare class UploadsController {
    private cloudinaryService;
    constructor(cloudinaryService: CloudinaryService);
    uploadImage(file: Express.Multer.File, folder?: string): Promise<{
        url: string;
        publicId: string;
    }>;
    uploadVoiceNote(file: Express.Multer.File): Promise<{
        url: string;
        publicId: string;
        duration: number | undefined;
    }>;
    deleteFile(publicId: string, resourceType?: 'image' | 'video'): Promise<{
        message: string;
    }>;
}
