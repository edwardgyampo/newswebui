export const formatDate = ({ date }: { date: string | Date }) => {
    let dt = new Date(date);
    const year = dt.getUTCFullYear();
    const day = dt.getUTCDate();
    const daySuffix = getDaySuffix(day);
    const month = dt.toLocaleString('default', { month: 'long' });

    return `${day}${daySuffix} ${month}, ${year}`;
}

export function getDaySuffix(d: number) {
    if (d >= 11 && d <= 13) return 'th';
    switch (d % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
    }
};