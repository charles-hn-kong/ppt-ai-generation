export type User = {
    openidHash: string;
    username: string;
    quato: number,
    refreshToken: string;
    refreshTokenExpireAt: number;
    createTime: number;
}

export type UserRow = {
    id?: number,
    open_id_hash: string,
    username: string,
    quota?: number,
    refresh_token: string
    refresh_token_expire_at: number,
    create_time: number
}