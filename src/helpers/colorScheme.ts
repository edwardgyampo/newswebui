const darkColorSchemeMediaQueryList = window.matchMedia(`(prefers-color-scheme: dark)`);

export function getDarkColorSchemeMediaQueryList() {
    return darkColorSchemeMediaQueryList;
}

export function isDarkColorScheme() {
    return darkColorSchemeMediaQueryList.matches;
}