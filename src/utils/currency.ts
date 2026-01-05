import type { Currency } from '../types';

export const CURRENCIES: Record<Currency, { name: string; symbol: string; flag: string }> = {
    USD: { name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
    JPY: { name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
    EUR: { name: 'Euro', symbol: '€', flag: '🇪🇺' },
    GBP: { name: 'British Pound', symbol: '£', flag: '🇬🇧' },
    AUD: { name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
    CAD: { name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
    CHF: { name: 'Swiss Franc', symbol: 'Fr', flag: '🇨🇭' },
    CNY: { name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
    KRW: { name: 'South Korean Won', symbol: '₩', flag: '🇰🇷' },
    BRL: { name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷' },
    ARS: { name: 'Argentine Peso', symbol: '$', flag: '🇦🇷' },
    COP: { name: 'Colombian Peso', symbol: '$', flag: '🇨🇴' },
    CLP: { name: 'Chilean Peso', symbol: '$', flag: '🇨🇱' },
    PEN: { name: 'Peruvian Sol', symbol: 'S/', flag: '🇵🇪' },
    UYU: { name: 'Uruguayan Peso', symbol: '$U', flag: '🇺🇾' },
    MXN: { name: 'Mexican Peso', symbol: '$', flag: '🇲🇽' },
};

export const SUPPORTED_CURRENCIES = Object.keys(CURRENCIES) as Currency[];

export const getCurrencyInfo = (code: Currency) => CURRENCIES[code];
