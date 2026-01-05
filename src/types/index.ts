export type Currency =
    | 'USD' | 'JPY' | 'EUR' | 'GBP' | 'AUD' | 'CAD' | 'CHF' | 'CNY'
    | 'KRW' | 'BRL' | 'ARS' | 'COP' | 'CLP' | 'PEN' | 'UYU' | 'MXN';

export interface ExchangeRate {
    pair: string; // e.g., "USD-JPY"
    rate: number;
    lastUpdated: string;
}

export interface RouteStep {
    id: string;
    fromCurrency: Currency;
    toCurrency: Currency;
    feePercentage: number;
    // Calculated fields (populated during calculation)
    exchangeRate?: number;
    amountAfterFee?: number;
    convertedAmount?: number;
}

export interface ExchangeRoute {
    id: string;
    sourceCurrency: Currency;
    targetCurrency: Currency; // Should match the last step's toCurrency
    steps: RouteStep[];
    totalFeeAmount?: number;
    finalAmount?: number;
}

export interface Scenario {
    id: string;
    name: string;
    sourceCurrency: Currency;
    targetCurrency: Currency;
    initialAmount: number;
    routes: ExchangeRoute[];
}
