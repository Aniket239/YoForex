import { signUpService } from "../services/AuthServices"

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