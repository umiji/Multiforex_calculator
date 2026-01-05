import type { Currency, ExchangeRoute, RouteStep } from '../types';

/**
 * Calculates the result of a single route step.
 * @param amount The input amount for this step.
 * @param rate The exchange rate (from -> to).
 * @param feePercentage The fee percentage (0-100).
 * @returns Object containing the calculations.
 */
export const calculateStep = (amount: number, rate: number, feePercentage: number) => {
    const feeAmount = amount * (feePercentage / 100);
    const amountAfterFee = amount - feeAmount;
    const convertedAmount = amountAfterFee * rate;
    return { feeAmount, amountAfterFee, convertedAmount };
};

/**
 * Calculates the total outcome of a route.
 * @param initialAmount The starting amount.
 * @param steps The steps in the route.
 * @param ratesMap A map of exchange rates where key is "BASE" (e.g. "USD") and value is Record<Target, rate>. 
 *                 Example: { USD: { JPY: 110, ... }, EUR: { ... } }
 *                 Or simpler: access rate via a function or just assume we have the rates needed.
 *                 For MVP, let's assume we pass a function or a big object? 
 *                 Actually, since we likely fetch rates per base currency, we might not have ALL rates.
 *                 Ideally we cache rates. 
 *                 Let's assume we receive a function `getRate(from, to)` that returns the rate or undefined.
 */
export const calculateRoute = (
    initialAmount: number,
    steps: RouteStep[],
    getRate: (from: Currency, to: Currency) => number | undefined
): ExchangeRoute & { resultAmount: number; totalFees: number; isValid: boolean } => {
    let currentAmount = initialAmount;
    let totalFees = 0;
    let isValid = true;

    const calculatedSteps = steps.map((step) => {
        const rate = getRate(step.fromCurrency, step.toCurrency);

        if (rate === undefined) {
            isValid = false;
            return { ...step, exchangeRate: 0, amountAfterFee: 0, convertedAmount: 0 };
        }

        const { amountAfterFee, convertedAmount } = calculateStep(currentAmount, rate, step.feePercentage);

        // Fee is in the source currency of the step. 
        // To aggregate total fees meaningfully, we usually need to convert them to a common base (e.g. original source or final target).
        // For simplicity in MVP, we might display fees per step or just sum the "lost value" (Initial - Final)?
        // But "Revenue" vs "Cost" is better.
        // Let's just store the step calculation.

        currentAmount = convertedAmount;

        // We can track "value lost" if we convert everything to target, but that's complex.
        // Let's just track the step values.

        return {
            ...step,
            exchangeRate: rate,
            amountAfterFee,
            convertedAmount
        };
    });

    return {
        id: 'temp-id', // Should be preserved from input if possible, but strict type says id is required.
        // Actually we are enhancing the route.
        sourceCurrency: steps[0]?.fromCurrency || 'USD', // Fallback
        targetCurrency: steps[steps.length - 1]?.toCurrency || 'USD',
        steps: calculatedSteps,
        finalAmount: isValid ? currentAmount : 0,
        resultAmount: isValid ? currentAmount : 0,
        totalFees, // Placeholder, as summing mixed currencies is invalid without conversion.
        isValid
    };
};
