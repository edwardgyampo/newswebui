export const truncateString = (str: string, { max = -1 }: { max: number }) => {
    if (max === -1 || str.length <= max) return str;
    return str.substring(0, max) + "...";
}