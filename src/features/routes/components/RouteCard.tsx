import React, { useMemo } from 'react';
import { Plus, Trash2, ArrowRight } from 'lucide-react';
import { useScenarioStore } from '../../../stores/useScenarioStore';
import { useRouteRates } from '../../rates/api/rates';
import { calculateRoute } from '../../../utils/calculations';
import { RouteStepItem } from './RouteStepItem';
import { CURRENCIES } from '../../../utils/currency';
import type { ExchangeRoute, Currency } from '../../../types';

interface RouteCardProps {
    route: ExchangeRoute;
    scenarioId: string;
    initialAmount: number;
}

export const RouteCard: React.FC<RouteCardProps> = ({ route, scenarioId, initialAmount }) => {
    const { removeRoute, addRouteStep, removeRouteStep, updateRouteStep } = useScenarioStore();

    // Identify unique currencies needed for fetching rates
    // We need rates for:
    // 1. source -> step1.from (Usually same, but logic handles it)
    // 2. step1.from -> step1.to
    // 3. step2.from -> step2.to
    const uniqueSources = useMemo(() => {
        const sources = new Set<Currency>();
        route.steps.forEach(step => sources.add(step.fromCurrency));
        return Array.from(sources);
    }, [route.steps]);

    const getRate = useRouteRates(uniqueSources);

    // Perform calculation
    const calculatedRoute = useMemo(() => {
        return calculateRoute(initialAmount, route.steps, getRate);
    }, [initialAmount, route.steps, getRate]);



    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center space-x-2">
                    <span className="font-semibold text-slate-700">Route Path</span>
                    <div className="flex items-center text-xs text-slate-400 space-x-1">
                        {route.steps.map((s, i) => (
                            <React.Fragment key={s.id}>
                                {i === 0 && <span>{s.fromCurrency}</span>}
                                <ArrowRight size={12} />
                                <span className="font-medium text-slate-600">{s.toCurrency}</span>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="text-right">
                        <span className="block text-xs text-slate-400 uppercase font-semibold">Final Amount</span>
                        <span className="text-lg font-bold text-indigo-900">
                            {CURRENCIES[route.targetCurrency]?.symbol}
                            {calculatedRoute.resultAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </span>
                    </div>
                    <button
                        onClick={() => removeRoute(scenarioId, route.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-1"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>

            <div className="p-6">
                <div className="space-y-0">
                    {/* Note: RouteStepItem has its own spacing/connector logic */}
                    {calculatedRoute.steps.map((step, index) => (
                        <RouteStepItem
                            key={step.id}
                            step={step}
                            index={index}
                            totalSteps={route.steps.length}
                            onUpdate={(updates) => updateRouteStep(scenarioId, route.id, step.id, updates)}
                            onRemove={() => removeRouteStep(scenarioId, route.id, step.id)}
                            calculatedValues={step.convertedAmount !== undefined ? {
                                exchangeRate: step.exchangeRate!,
                                amountAfterFee: step.amountAfterFee!,
                                convertedAmount: step.convertedAmount!
                            } : undefined}
                        />
                    ))}
                </div>

                <div className="mt-8 flex justify-center">
                    <button
                        onClick={() => addRouteStep(scenarioId, route.id)}
                        className="flex items-center px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors text-sm font-medium"
                    >
                        <Plus size={16} className="mr-1.5" />
                        Add Intermediate Step
                    </button>
                </div>
            </div>
        </div>
    );
};
