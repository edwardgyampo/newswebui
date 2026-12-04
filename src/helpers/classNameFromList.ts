export function classNameFromList(tokens: any[]) {
    return tokens.reduce((list: string[], token) => {
        if (typeof token === "string" && token !== "") {
            list.push(token.trim());
        }
        return list;
    }, []).join(" ");
}