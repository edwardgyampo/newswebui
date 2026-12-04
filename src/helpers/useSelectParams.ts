import { useMemo } from "react";
import { useSearchParams } from "react-router";

export const useSelectParam = ({ name }: { name: string }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const params = new URLSearchParams(searchParams);
    const paramValue = params.get(name.toLowerCase());
    const selectedValues = useMemo(() => {
        return paramValue ? paramValue.split(",") : [] as string[]
    }, [paramValue]);

    const selectValue = ({ value }: { value: string }) => {
        if (selectedValues.includes(value.toLowerCase())) return;
        selectedValues.push(value.toLowerCase());
        params.set(name, selectedValues.join(","));
        setSearchParams(_ => params);
    };

    const setSelectedValues = ({ values }: { values: string[] }) => {
        selectedValues.splice(0, selectedValues.length);
        selectedValues.push(...values.map(value => value.toLowerCase()));
        params.set(name, selectedValues.join(","));
        setSearchParams(_ => params);
    };

    const deselectValue = ({ value }: { value: string }) => {
        if (!selectedValues.includes(value.toLowerCase())) return;
        selectedValues.splice(selectedValues.indexOf(value.toLowerCase()), 1);
        params.set(name.toLowerCase(), selectedValues.join(","));
        setSearchParams(_ => params);
    };

    const isSelectedValue = ({ value }: { value: string }) => {
        return selectedValues.includes(value.toLowerCase());
    }

    return {
        selectedValues,
        selectValue,
        deselectValue,
        setSelectedValues,
        isSelectedValue,
    }
}