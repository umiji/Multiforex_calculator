import { useQuery, useQueries } from '@tanstack/react-query';
import type { Currency } from '../../../types';


const API_BASE_URL = 'https://open.er-api.com/v6/latest';

interface ExchangeRateResponse {
    result: string;
    provider: string;
    documentation: string;
    terms_of_use: string;
    time_last_update_unix: number;
    time_last_update_utc: string;
    time_next_update_unix: number;
    time_next_update_utc: string;
    time_eol_unix: number;
    base_code: string;
    rates: Record<string, number>;
}

export const fetchRates = async (baseCurrency: Currency): Promise<Record<string, number>> => {
    const response = await fetch(`${API_BASE_URL}/${baseCurrency}`);

    if (!response.ok) {
        throw new Error('Failed to fetch exchange rates');
    }

    const data: ExchangeRateResponse = await response.json();
    return data.rates;
};

export const useExchangeRates = (baseCurrency: Currency) => {
    return useQuery({
        queryKey: ['exchangeRates', baseCurrency],
        queryFn: () => fetchRates(baseCurrency),
        staleTime: 1000 * 60 * 60, // 1 hour
    });
};

export const useRouteRates = (uniqueCurrencies: Currency[]) => {
    return useQueries({
        queries: uniqueCurrencies.map((base) => ({
            queryKey: ['exchangeRates', base],
            queryFn: () => fetchRates(base),
            staleTime: 1000 * 60 * 60,
        })),
        combine: (results: { data: Record<string, number> | undefined, isSuccess: boolean }[]) => {
            return (from: Currency, to: Currency) => {
                const index = uniqueCurrencies.indexOf(from);
                if (index === -1) return undefined;
                // Check if query was successful and has data
                const queryResult = results[index];
                if (!queryResult || !queryResult.data) return undefined;
                return queryResult.data[to];
            };
        }
    });
};
