import { generatePptOutlineDirections, generatePptJsonFromOutline } from "../services/ppt.services";
import { ApiRequest, ApiRequestBody, ApiResponse, TopicApiRequest, OutlineApiRequest } from "../types/apiTypes";
import { sendFailResponse, sendSuccessResponse } from "../utils/ResponseUtil";

export const getSynopsis = async (
    req: ApiRequestBody<TopicApiRequest>,
    res: ApiResponse<string[]>
): Promise<void> => {
    const { topic } = req.body;

    // Validate that topic exists and is not empty
    if (!topic || typeof topic !== "string" || !topic.trim()) {
        sendFailResponse(res, 500, "Topic is required and must be a non-empty string");
        return;
    }

    try {
        const directions = await generatePptOutlineDirections(topic);

        if (!directions || directions.length === 0) {

            sendFailResponse(res, 500, "Failed to generate outline directions");

            return;
        }

        // Successfully return directions array
        sendSuccessResponse(res, directions)
    } catch (error) {
        console.error("Error in getSynopsis:", error);
        sendFailResponse(res, 500, "Internal server error");
    }
};

export const generatePptFromOutline = async (
    req: ApiRequestBody<OutlineApiRequest>,
    res: ApiResponse<any>
): Promise<void> => {
    const { outline } = req.body;

    // Validate that outline exists and is not empty
    if (!outline || typeof outline !== "string" || !outline.trim()) {
        sendFailResponse(res, 500, "Outline is required and must be a non-empty string");
        return;
    }

    try {
        const pptJson = await generatePptJsonFromOutline(outline);

        if (!pptJson) {
            sendFailResponse(res, 500, "Failed to generate PPT JSON from outline");
            return;
        }

        // Successfully return PPT JSON structure
        sendSuccessResponse(res, pptJson);
    } catch (error) {
        console.error("Error in generatePptFromOutline:", error);
        sendFailResponse(res, 500, "Internal server error");
    }
};
