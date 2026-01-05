import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { Currency, ExchangeRoute, Scenario, RouteStep } from '../types';


interface ScenarioState {
    scenarios: Scenario[];
    activeScenarioId: string | null;

    // Actions
    addScenario: () => void;
    removeScenario: (id: string) => void;
    setActiveScenario: (id: string) => void;
    updateScenario: (id: string, updates: Partial<Scenario>) => void;

    addRoute: (scenarioId: string) => void;
    removeRoute: (scenarioId: string, routeId: string) => void;
    updateRoute: (scenarioId: string, routeId: string, updates: Partial<ExchangeRoute>) => void;

    addRouteStep: (scenarioId: string, routeId: string) => void;
    removeRouteStep: (scenarioId: string, routeId: string, stepId: string) => void;
    updateRouteStep: (scenarioId: string, routeId: string, stepId: string, updates: Partial<RouteStep>) => void;
}

// Helper to create a default route
const createDefaultRoute = (source: Currency, target: Currency): ExchangeRoute => ({
    id: uuidv4(),
    sourceCurrency: source,
    targetCurrency: target,
    steps: [
        {
            id: uuidv4(),
            fromCurrency: source,
            toCurrency: target,
            feePercentage: 0,
        }
    ]
});

// Helper to create a default scenario
const createDefaultScenario = (): Scenario => {
    const id = uuidv4();
    const source: Currency = 'USD';
    const target: Currency = 'JPY';
    return {
        id,
        name: 'New Scenario',
        sourceCurrency: source,
        targetCurrency: target,
        initialAmount: 1000,
        routes: [createDefaultRoute(source, target)]
    };
};

export const useScenarioStore = create<ScenarioState>((set) => ({
    scenarios: [createDefaultScenario()],
    activeScenarioId: null, // Will key off index 0 initially if null

    addScenario: () => set((state) => {
        const newScenario = createDefaultScenario();
        return {
            scenarios: [...state.scenarios, newScenario],
            activeScenarioId: newScenario.id
        };
    }),

    removeScenario: (id) => set((state) => {
        if (state.scenarios.length <= 1) return state; // Don't delete last one
        const newScenarios = state.scenarios.filter(s => s.id !== id);
        const newActiveId = id === state.activeScenarioId ? newScenarios[0].id : state.activeScenarioId;
        return { scenarios: newScenarios, activeScenarioId: newActiveId };
    }),

    setActiveScenario: (id) => set({ activeScenarioId: id }),

    updateScenario: (id, updates) => set((state) => ({
        scenarios: state.scenarios.map(s => s.id === id ? { ...s, ...updates } : s)
    })),

    addRoute: (scenarioId) => set((state) => ({
        scenarios: state.scenarios.map(s => {
            if (s.id !== scenarioId) return s;
            return {
                ...s,
                routes: [...s.routes, createDefaultRoute(s.sourceCurrency, s.targetCurrency)]
            };
        })
    })),

    removeRoute: (scenarioId, routeId) => set((state) => ({
        scenarios: state.scenarios.map(s => {
            if (s.id !== scenarioId) return s;
            return {
                ...s,
                routes: s.routes.filter(r => r.id !== routeId)
            };
        })
    })),

    updateRoute: (scenarioId, routeId, updates) => set((state) => ({
        scenarios: state.scenarios.map(s => {
            if (s.id !== scenarioId) return s;
            return {
                ...s,
                routes: s.routes.map(r => r.id === routeId ? { ...r, ...updates } : r)
            };
        })
    })),

    addRouteStep: (scenarioId, routeId) => set((state) => ({
        scenarios: state.scenarios.map(s => {
            if (s.id !== scenarioId) return s;
            return {
                ...s,
                routes: s.routes.map(r => {
                    if (r.id !== routeId) return r;
                    // Logic to add a step. Usually adds an intermediate hop.
                    // For simplicity, just append a step that connects last to target? 
                    // Or insert? Let's just append a generic step for now.
                    const lastStep = r.steps[r.steps.length - 1];
                    const newStep: RouteStep = {
                        id: uuidv4(),
                        fromCurrency: lastStep ? lastStep.toCurrency : s.sourceCurrency,
                        toCurrency: s.targetCurrency,
                        feePercentage: 0
                    };
                    return { ...r, steps: [...r.steps, newStep] };
                })
            };
        })
    })),

    removeRouteStep: (scenarioId, routeId, stepId) => set((state) => ({
        scenarios: state.scenarios.map(s => {
            if (s.id !== scenarioId) return s;
            return {
                ...s,
                routes: s.routes.map(r => {
                    if (r.id !== routeId) return r;
                    if (r.steps.length <= 1) return r; // Prevent empty routes
                    return { ...r, steps: r.steps.filter(step => step.id !== stepId) };
                })
            };
        })
    })),

    updateRouteStep: (scenarioId, routeId, stepId, updates) => set((state) => ({
        scenarios: state.scenarios.map(s => {
            if (s.id !== scenarioId) return s;
            return {
                ...s,
                routes: s.routes.map(r => {
                    if (r.id !== routeId) return r;
                    return {
                        ...r,
                        steps: r.steps.map(step => step.id === stepId ? { ...step, ...updates } : step)
                    };
                })
            };
        })
    })),

}));
