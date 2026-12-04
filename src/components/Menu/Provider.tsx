import { createContext, useEffect, useState, type PropsWithChildren, type SetStateAction } from "react";

export const MenuContext = createContext<Partial<{
    isAnimated: boolean,
    isMenuDisabled: boolean,
    previousMenuOption: string,
    activeMenuOption: string,
    selectedOptions: string[],
    actions: {
        selectMenuOption: (name: string) => void,
        deselectMenuOption: (name: string) => void,
        setIsMenuDisabled: React.Dispatch<SetStateAction<boolean>>
    }
}>>({});

export const MenuProvider = (props: PropsWithChildren<{
    defaultOption?: string
}>) => {

    const [isMenuDisabled, setIsMenuDisabled] = useState(false);
    const [isAnimated, setIsAnimated] = useState(false);
    const [selectedOptionsHistory, setSelectedOptionsHistory] = useState<string[]>([]);
    const previousMenuOption = selectedOptionsHistory[selectedOptionsHistory.length - 2];
    const activeMenuOption = selectedOptionsHistory[selectedOptionsHistory.length - 1];

    useEffect(() => {
        setSelectedOptionsHistory(props.defaultOption ? [props.defaultOption.toLowerCase()] : []);
    }, [props.defaultOption]);

    const selectMenuOption = (name: string, isAnimated: boolean = true) => {
        if (activeMenuOption === name) return;

        setIsAnimated(isAnimated);

        setSelectedOptionsHistory(s => {
            const options = [...s];

            if (options.indexOf(name) > -1) {
                options.splice(options.indexOf(name), 1);
            }

            return [...options, name];
        })
    };

    const deselectMenuOption = (name: string, _: boolean = true) => {
        setSelectedOptionsHistory(s => {
            const options = [...s];
            options.splice(options.indexOf(name), 1);
            return options;
        })
    };
    

    return <MenuContext.Provider value={{
        isAnimated,
        isMenuDisabled,
        previousMenuOption,
        activeMenuOption,
        selectedOptions: selectedOptionsHistory,
        actions: {
            selectMenuOption,
            deselectMenuOption,
            setIsMenuDisabled
        }
    }}>
        {props.children}
    </MenuContext.Provider>
}