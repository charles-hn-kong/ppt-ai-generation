import { JwtPayload } from "jsonwebtoken";
import { getUser } from "../services/user.service";
import { ApiRequestBody, ApiResponse, LoginApiResponse, TokenApiRequest } from "../types/apiTypes";
import { getAccessToken, getCryptoHash } from "../utils/jwt";
import { sendFailResponse, sendSuccessResponse } from "../utils/ResponseUtil";

const getOpenId = (code: string) => {
    return `${code} Shay1011`;
}

export const onLoginByOpenId = async (req: ApiRequestBody<TokenApiRequest>, res: ApiResponse<LoginApiResponse>) => {
    const { code } = req.body;

    const openid = getOpenId(code);

    const openidHash = getCryptoHash(openid);

    const user = getUser(openidHash);

    if (!user) {
        sendFailResponse(res, 401, 'Login failed!');
        return;
    }

    const jwtPayload: JwtPayload = {
        sub: openidHash,
        iat: Date.now()
    }
    const { username, quato, refreshToken, refreshTokenExpireAt, createTime } = user;
    const loginRes: LoginApiResponse = {
        username,
        quato,
        accessToken: getAccessToken(jwtPayload),
        refreshToken,
        refreshTokenExpireAt,
        createTime
    }

    sendSuccessResponse(res, loginRes);
} 