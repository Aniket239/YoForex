import { ApiEndpoints } from "../api/ApiEndpoints";
import apiInstance from "../api/ApiInstance";

export const signUpService = async (apiBody:any) => {
    try {
        const response = await apiInstance.post(ApiEndpoints.signup, apiBody);
        return response;
    } catch (error:any) {
        console.error(error);
        console.error(error?.response);
        return error?.response;
    }
}