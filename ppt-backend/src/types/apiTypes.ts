import { Request, Response } from 'express';

export type ApiResponse<T> = Response<{
    code: number;
    message?: string;
    data?: T
}>

export type ApiRequest = Request;
export type ApiRequestBody<T> = Request<{}, {}, T>
export type ApiRequestQuery<T> = Request<{}, {}, {}, T>


export type LoginApiRequest = {
    username: string,
}

export type TokenApiResponse = {
    accessToken: string,
    refreshToken: string,
    refreshTokenExpireAt: number
}

export type TokenApiRequest = {
    code: string
}

export type LoginApiResponse = {
    username: string,
    quato: number,
    accessToken: string,
    refreshToken: string,
    refreshTokenExpireAt: number,
    createTime: number
}

export type TopicApiRequest = {
    topic: string
}

export interface OutlineApiRequest {
  outline: string;
}