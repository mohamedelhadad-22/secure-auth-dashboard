import Cookies from "js-cookie"


export const setAuthCookie = (token: string) => {
    Cookies.set('auth_token', token, { expires: 7, path: '/' })
}


export const getAuthCookie = () => {
    Cookies.get('auth_token')
}

export const removeAuthCookie = () => {
    Cookies.get('auth_token')
}