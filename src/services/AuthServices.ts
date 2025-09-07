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

export const verifySignUpService = async (apiBody:any) => {
    try {
        const response = await apiInstance.post(ApiEndpoints.verifySignupOtp, apiBody);
        return response;
    } catch (error:any) {
        console.error(error);
        console.error(error?.response);
        return error?.response;
    }
}

export const loginOtpService = async (apiBody:any) => {
    try {
        const response = await apiInstance.post(ApiEndpoints.loginOtp, apiBody);
        return response;
    } catch (error:any) {
        console.error(error);
        console.error(error?.response);
        return error?.response;
    }
}

export const verifyLoginOtpService = async (apiBody:any) => {
    try {
        const response = await apiInstance.post(ApiEndpoints.verifyLoginOtp, apiBody);
        return response;
    } catch (error:any) {
        console.error(error);
        console.error(error?.response);
        return error?.response;
    }
}

export const verifyEmailLoginService = async (apiBody:any) => {
    try {
        const response = await apiInstance.post(ApiEndpoints.verifyEmailLogin, apiBody);
        return response;
    } catch (error:any) {
        console.error(error);
        console.error(error?.response);
        return error?.response;
    }
}

export const getUserDetailsService = async (token:any) => {
    console.log(token);
    
    const headers = {
        Authorization: `Bearer ${token}`,
    }
    try {
        const response = await apiInstance.get(ApiEndpoints.profile,{headers: headers} );
        return response;
    } catch (error:any) {
        console.error(error);
        console.error(error?.response);
        return error?.response;
    }
}

export const logoutService = async ( ) => {
    try {
        const logoutResponse = await apiInstance.post(ApiEndpoints.logout);
        return logoutResponse;
    } catch (error:any) {
        console.error(error);
        console.error(error?.response);
        return error?.response;
        
    }
}