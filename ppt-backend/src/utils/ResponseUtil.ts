import { ApiResponse } from '../types/apiTypes'

export const sendSuccessResponse = <T>(res: ApiResponse<T>, data: T ): ApiResponse<T> => {
    return res.status(200).json({code: 200, message: 'ok', data});
}

export const sendFailResponse = <T>(res: ApiResponse<T>, code: number, message: string): ApiResponse<T> => {
    return res.status(code).json({code, message});
}