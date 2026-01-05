import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useScenarioStore } from '../../../stores/useScenarioStore';
import { CURRENCIES, SUPPORTED_CURRENCIES } from '../../../utils/currency';
import type { Currency } from '../../../types';

export const ScenarioEditor: React.FC = () => {
    const { scenarios, activeScenarioId, updateScenario } = useScenarioStore();

    const activeScenario = scenarios.find(s => s.id === activeScenarioId) || scenarios[0];

    if (!activeScenario) return null;

    const handleUpdate = (field: string, value: any) => {
        updateScenario(activeScenario.id, { [field]: value });
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                <SettingsIcon className="w-5 h-5 mr-2 text-indigo-500" />
                Scenario Settings
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">Investment Amount</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-slate-400">{CURRENCIES[activeScenario.sourceCurrency].symbol}</span>
                        </div>
                        <input
                            type="number"
                            value={activeScenario.initialAmount}
                            onChange={(e) => handleUpdate('initialAmount', Number(e.target.value))}
                            className="pl-8 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 transition-colors"
                        />
                    </div>
                </div>

                <div className="flex items-end space-x-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-slate-600 mb-2">Source Currency</label>
                        <select
                            value={activeScenario.sourceCurrency}
                            onChange={(e) => handleUpdate('sourceCurrency', e.target.value as Currency)}
                            className="w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            {SUPPORTED_CURRENCIES.map(code => (
                                <option key={code} value={code}>{CURRENCIES[code].flag} {code}</option>
                            ))}
                        </select>
                    </div>

                    <div className="pb-3 text-slate-400">
                        <ArrowRight size={24} />
                    </div>

                    <div className="flex-1">
                        <label className="block text-sm font-medium text-slate-600 mb-2">Target Currency</label>
                        <select
                            value={activeScenario.targetCurrency}
                            onChange={(e) => handleUpdate('targetCurrency', e.target.value as Currency)}
                            className="w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            {SUPPORTED_CURRENCIES.map(code => (
                                <option key={code} value={code}>{CURRENCIES[code].flag} {code}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper icon
const SettingsIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
);
