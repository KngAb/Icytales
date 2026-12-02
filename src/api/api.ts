
import api from "./Axios";

export const get = async <T>(url: string): Promise<T> => {
    const response = await api.get<T>(url);
    return response.data;
};

export const post = async <T>(
    url: string,
    data?: unknown
): Promise<T> => {
    const response = await api.post<T>(url, data);
    return response.data;
};

export const put = async <T>(
    url: string,
    data: unknown
): Promise<T> => {
    const response = await api.put<T>(url, data);
    return response.data;
};

export const patch = async <T>(
    url: string,
    data: unknown
): Promise<T> => {
    const response = await api.patch<T>(url, data);
    return response.data;
};

export const remove = async <T>(url: string): Promise<T> => {
    const response = await api.delete<T>(url);
    return response.data;
};
