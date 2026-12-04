export const populate = (array: string[]) => {
    return array.map((str, i) => `populate[${i}]=${str}`).join('&');
}