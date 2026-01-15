import {defineStore} from "pinia";
import type {ApiResponse, TendersDTO, TenderStatus} from "../types/DTO";
import axios from "axios";

type TendersState = {
    tenders: TendersDTO[];
    filteredTenders: TendersDTO[];
    inputSearchValue: string;
    page: number;
    perPage: number;
    totalItems: number;
    totalPages: number;
}

type FilterSort = 'asc' | 'desc';

export const useTendersStore = defineStore('tenders', {
    state: (): TendersState => ({
        tenders: [],
        filteredTenders: [],
        inputSearchValue: '',
        page: 1,
        perPage: 3,
        totalItems: 8,
        totalPages: 3
    }),
    actions: {
        async fetchTenders() {
            const response = await axios.get<ApiResponse>('/data/api.json');

            this.tenders = response.data.tenders;
            this.filteredTenders = response.data.tenders;
        },
        setFilterTitles(search: string) {
            this.filteredTenders = [...this.tenders].filter((item) =>
                item.title.toLowerCase().includes(search.toLowerCase()));
        },
        setFilterSort(sort: FilterSort) {
            this.filteredTenders = [...this.tenders].sort((a, b) =>
                sort === 'asc' ? a.amount - b.amount : b.amount - a.amount,);
        },
        setFilterStatus(status: TenderStatus) {
            this.filteredTenders = [...this.tenders].filter((item) =>
                item.status === status);
        },
        resetFilters() {
            this.filteredTenders = [...this.tenders];
        }
    },
    getters: {},
});