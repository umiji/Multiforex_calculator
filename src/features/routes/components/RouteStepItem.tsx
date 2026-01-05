import React from 'react';
import { ArrowDown, Trash2 } from 'lucide-react';
import { CURRENCIES, SUPPORTED_CURRENCIES } from '../../../utils/currency';
import type { RouteStep, Currency } from '../../../types';

interface RouteStepItemProps {
    step: RouteStep;
    index: number;
    totalSteps: number;
    onUpdate: (updates: Partial<RouteStep>) => void;
    onRemove: () => void;
    calculatedValues?: {
        exchangeRate: number;
        amountAfterFee: number;
        convertedAmount: number;
    };
}

export const RouteStepItem: React.FC<RouteStepItemProps> = ({
    step,
    index,
    totalSteps,
    onUpdate,
    onRemove,
    calculatedValues
}) => {
    // If it's the last step, it goes to target. 
    // Intermediate steps go from X to Y. 
    // Step definitions in our model are: from -> to.

    return (
        <div className="relative pl-8 pb-8 last:pb-0">
            {/* Connector Line */}
            <div className="absolute left-3.5 top-8 bottom-0 w-0.5 bg-indigo-100 last:hidden" />

            {/* Node Dot */}
            <div className="absolute left-0 top-2 w-7 h-7 rounded-full bg-indigo-50 border-2 border-indigo-200 flex items-center justify-center z-10">
                <span className="text-xs font-bold text-indigo-600">{index + 1}</span>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200/60 hover:border-indigo-300 transition-colors">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">

                    {/* From Currency (Read-only usually, as it matches previous To, except first) */}
                    <div className="sm:col-span-3">
                        <div className="text-xs text-slate-400 uppercase font-semibold mb-1">From</div>
                        <div className="flex items-center space-x-2 font-medium text-slate-700">
                            <span>{CURRENCIES[step.fromCurrency].flag}</span>
                            <span>{step.fromCurrency}</span>
                        </div>
                    </div>

                    <div className="sm:col-span-1 flex justify-center text-slate-300">
                        <ArrowDown size={16} className="transform -rotate-90 sm:rotate-0" />
                    </div>

                    {/* To Currency */}
                    <div className="sm:col-span-3">
                        <div className="text-xs text-slate-400 uppercase font-semibold mb-1">To</div>
                        <select
                            value={step.toCurrency}
                            onChange={(e) => onUpdate({ toCurrency: e.target.value as Currency })}
                            className="text-sm w-full rounded-md border-slate-300 py-1.5 focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            {SUPPORTED_CURRENCIES.map(c => (
                                <option key={c} value={c}>{CURRENCIES[c].flag} {c}</option>
                            ))}
                        </select>
                    </div>

                    {/* Fee Input */}
                    <div className="sm:col-span-2">
                        <div className="text-xs text-slate-400 uppercase font-semibold mb-1">Fee (%)</div>
                        <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.1"
                            value={step.feePercentage}
                            onChange={(e) => onUpdate({ feePercentage: Number(e.target.value) })}
                            className="text-sm w-full rounded-md border-slate-300 py-1.5 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>

                    {/* Calculated Output Display */}
                    <div className="sm:col-span-2 text-right">
                        <div className="text-xs text-slate-400 uppercase font-semibold mb-1">Result</div>
                        {calculatedValues ? (
                            <div className="font-mono text-sm font-medium text-emerald-600">
                                {calculatedValues.convertedAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                <span className="text-xs ml-1 text-slate-500">{step.toCurrency}</span>
                            </div>
                        ) : (
                            <div className="text-sm text-slate-400">...</div>
                        )}
                        {calculatedValues && (
                            <div className="text-[10px] text-slate-400 mt-1">
                                Rate: {calculatedValues.exchangeRate.toFixed(4)}
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="sm:col-span-1 text-right">
                        {totalSteps > 1 && (
                            <button
                                onClick={onRemove}
                                className="p-1.5 text-slate-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors"
                            >
                                <Trash2 size={16} />
                            </button>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};
