import { api } from '../api';

export const pdfService = {

    create: async(data: object) => await api.post(`/pdf/checkout`, data),
    download: async(id: string) => await api.getPdf(`/pdf/download/${id}`),
    preview: async(id: string, data: object) => await api.postPdf(`/pdf/preview/${id}`, data)

}