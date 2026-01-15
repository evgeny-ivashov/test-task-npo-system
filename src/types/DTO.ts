export type TenderStatus = 'open' | 'close' | 'inProgress';

export type TendersDTO = {
    id: string;
    title: string;
    submission_date: string;
    status: TenderStatus;
    amount: number;
    region: string;
    client: string;
    category: string;
}

export type ApiResponse = {
    tenders: TendersDTO[];
    page: number;
    perPage: number;
    totalItems: number;
    totalPages: number;
};