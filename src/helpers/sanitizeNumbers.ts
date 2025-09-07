export const sanitizeNumber = (value: string) => {
    return value.replace(/[^0-9]/g, '')
}