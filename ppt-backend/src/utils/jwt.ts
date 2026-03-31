import jwt, { JwtPayload } from 'jsonwebtoken';
import { v4 } from 'uuid';
import crypto from 'crypto';
import bcrypt from 'bcrypt';

export const getAccessToken = (jwtPayload: JwtPayload) => {
    return jwt.sign(jwtPayload, process.env.JWT_SECRET!, { expiresIn: '2h' });
}

export const getRefreshToken = () => {
    return v4();
}

export const getRefreshTokenExpireAt = () => {
    return Date.now() + 30 * 24 * 60 * 60 * 1000;
}

export const getCreateTime = () => {
    return Date.now();
}

export const getCryptoHash = (origin: string) => {
    return crypto.createHash('sha256').update(origin).digest('hex');
};

export const getBcryptHash = async (origin: string) => {
    const saltRounds = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(origin, saltRounds);
    return
}
