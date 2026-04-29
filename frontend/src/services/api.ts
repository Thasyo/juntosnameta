const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const api = {

    get: async (url: string) => {
        const response = await fetch(`${BASE_URL}${url}`, {
            credentials: 'include'
        });
        
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Erro na requisição");
        }

        return data;
    },

    getPdf: async (url: string) => {
        try
        {
            const response = await fetch(`${BASE_URL}${url}`, {
                credentials: 'include'
            });

            if (!response.ok) {
                throw new Error("Erro na requisição");
            }

            return response.blob();
        } catch(error) {
            throw new Error(`Erro na requisição: ${error}`);
        }
    },

    post: async(url: string, body?: object) => {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(body),
            credentials: 'include'
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Erro na requisição");
        }

        return data;
    },

    postPdf: async(url: string, body: object) => {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(body),
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error("Erro na requisição");
        }

        const data = await response.blob();

        return data;
    },

    put: async(url: string, body: any) => {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            credentials: 'include'
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Erro na requisição");
        }

        return data;
    },

    delete: async(url: string, body: any) => {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body.data),
            credentials: 'include'
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Erro na requisição");
        }

        return data;
    }

}