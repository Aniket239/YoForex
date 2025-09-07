import { getUserDetailsService, loginOtpService, logoutService, signUpService, verifyEmailLoginService, verifyLoginOtpService, verifySignUpService } from "../services/AuthServices"

export const signupController = async (name: string , email: string , phone: string , password: string ) => {
    const apiBody = {
        name: name,
        email: email,
        phone: phone,
        password: password
    }
    const signupResponse = await signUpService(apiBody)
    return signupResponse
}

export const verifySignupController = async (phone: string, otp: string) => {
    const apiBody = {
        phone: phone,
        otp: otp
    }
    const verifySignupResponse = await verifySignUpService(apiBody)
    return verifySignupResponse
}

export const loginOtpController = async (phone: string) => {
    const apiBody = {
        phone: phone,
    }
    const loginOtpResponse = await loginOtpService(apiBody)
    return loginOtpResponse
}

export const verifyLoginOtpController = async (phone: string, otp: string) => {
    const apiBody = {
        phone: phone,
        otp: otp
    }
    const verifyLoginOtpResponse = await verifyLoginOtpService(apiBody)
    return verifyLoginOtpResponse
}

export const verifyEmailLoginController = async (email:string, password:string) => {
    const apiBody = {
        email: email,
        password: password,
    }
    const verifyEmailLoginResponse = await verifyEmailLoginService(apiBody)
    return verifyEmailLoginResponse
}

export const getUserDetailsController = async (token:string) => {
const userDetails = await getUserDetailsService(token)
return userDetails
}

export const logoutController = async () => {
    const logoutResponse = await logoutService();
    return logoutResponse;
}