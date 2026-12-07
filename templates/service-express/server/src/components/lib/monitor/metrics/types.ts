import type { LabelValues } from 'nstarter-metrics';

export interface IDemoLabels extends LabelValues<'type'> {
    type: string;
}
