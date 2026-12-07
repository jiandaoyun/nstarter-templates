import { BaseMetric, Counter } from 'nstarter-metrics';
import type { IDemoLabels } from './types.js';

class DemoMetric extends BaseMetric<Counter<'type'>> {
    protected _metric = new Counter<'type'>({
        name: 'demo_count',
        help: 'Demo event count',
        labelNames: ['type']
    });

    public inc(labels: IDemoLabels) {
        this._metric.inc(labels, 1);
    }
}

export const demoMetric = new DemoMetric().register();
