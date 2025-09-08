import { Redis } from 'ioredis';
import 'dotenv/config';

const getRedisUrl = () => {
    if(process.env.REDIS_CONNECTION_STRING) {
        return process.env.REDIS_CONNECTION_STRING;
    }
    throw new Error('No Redis connection string found in environment variables');
}

export const redis = new Redis(getRedisUrl()); 