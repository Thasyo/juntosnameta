const BASE_URL = "http://localhost:3000";

export const api = {

    get: async(url: string) => {
        const response = await fetch(`${BASE_URL}${url}`);
        if(!response.ok)
        {
            const errorData = await response.json();
            console.error("Detalhes do erro no backend:", errorData);
            throw new Error(errorData.message || 'Erro na requisição');
        }
        return response.json();
    },

    post: async(url: string, body: object) => {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(body)
        });
        return response.json();
    },

    put: async(url: string, body: any) => {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body.data)
        });

        return response.json();
    },

    delete: async(url: string, body: any) => {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body.data)
        });

        return response.json();
    }

}