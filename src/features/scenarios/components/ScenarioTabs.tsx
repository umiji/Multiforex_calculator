import React from 'react';
import { Plus, X } from 'lucide-react';
import { useScenarioStore } from '../../../stores/useScenarioStore';
import clsx from 'clsx';

export const ScenarioTabs: React.FC = () => {
    const { scenarios, activeScenarioId, setActiveScenario, addScenario, removeScenario } = useScenarioStore();

    const handleTabClick = (id: string) => {
        setActiveScenario(id);
    };

    const activeId = activeScenarioId || (scenarios[0]?.id);

    return (
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {scenarios.map((scenario) => (
                <div
                    key={scenario.id}
                    className={clsx(
                        "group relative flex items-center space-x-2 px-4 py-2 rounded-t-lg border-b-2 cursor-pointer transition-all duration-200 whitespace-nowrap",
                        activeId === scenario.id
                            ? "border-indigo-600 bg-white text-indigo-900 shadow-sm"
                            : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                    )}
                    onClick={() => handleTabClick(scenario.id)}
                >
                    <span className="font-medium text-sm">{scenario.name}</span>
                    {scenarios.length > 1 && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                removeScenario(scenario.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 p-0.5 rounded-full hover:bg-slate-200/50 text-slate-400 hover:text-red-500 transition-all"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>
            ))}

            <button
                onClick={addScenario}
                className="flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                title="Add new scenario"
            >
                <Plus size={20} />
            </button>
        </div>
    );
};
