import type { AxiosRequestConfig } from "axios";
import type { ContentType } from "./contentTypes";
import { CMS_URL } from "./server";

export const apiPath = "/api/";

const CMS_API_TOKEN = import.meta.env.VITE_API_TOKEN;

export const baseAxiosRequestConfig: AxiosRequestConfig = {
    headers: {
        Authorization: `Bearer ${CMS_API_TOKEN}`
    }
};

export type StrapiApiActionNames = 'find' | 'findOne';

export type StrapiApiActions = {
    [key in StrapiApiActionNames]: (...args: any) => AxiosRequestConfig
};

export const StrapiApiActions: StrapiApiActions = {
    findOne: ({ contentType, documentId }: {
        contentType: ContentType;
        documentId: string;
    }) => ({
        method: "GET",
        url: `${CMS_URL}${apiPath}${contentType.pluralApiId}/${documentId}`,
        ...baseAxiosRequestConfig
    }) as AxiosRequestConfig,

    find: ({ contentType }: {
        contentType: ContentType;
    }) => ({
        method: "GET",
        url: `${CMS_URL}${apiPath}${contentType.type === "single" ? contentType.singularApiId: contentType.pluralApiId}`,
        ...baseAxiosRequestConfig
    }) as AxiosRequestConfig
};
