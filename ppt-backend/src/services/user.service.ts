import { User, UserRow } from "../types/user.type";
import randomName from 'cnname';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { v4 } from 'uuid';
import { getAccessToken, getCreateTime, getRefreshToken, getRefreshTokenExpireAt } from "../utils/jwt";
import { createUser, findUserByOpenidHash } from "../repos/user.repo";
import { createDataForDB } from "../utils/dbUtil";
import openai from "openai";

export const getUser = (openidHash: string): User | undefined => {

    if (!openidHash) {
        return;
    }

    let userRow: UserRow | undefined = findUserByOpenidHash(openidHash);
    let user: User | undefined;
    if (!userRow) {
        
        userRow = {
            open_id_hash: openidHash,
            username: randomName.getName(),
            refresh_token: getRefreshToken(),
            refresh_token_expire_at: getRefreshTokenExpireAt(),
            create_time: getCreateTime()
        }

        const createdUserRow = createUser(userRow);
        if (!createdUserRow) {
            return undefined;
        }

    }

    user = {
        openidHash: userRow.open_id_hash,
        quato: userRow.quota || 0,
        username: userRow.username,
        refreshToken: userRow.refresh_token,
        refreshTokenExpireAt: userRow.refresh_token_expire_at,
        createTime: userRow.create_time
    }

    return user;
}

