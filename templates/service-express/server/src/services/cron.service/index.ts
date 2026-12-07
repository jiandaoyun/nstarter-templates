import { demoCronJob } from './demo.job.js';
import _ from 'lodash';
import type { BaseCronJob } from './base.job.js';

export const cronJobs = [
    demoCronJob
];

/**
 * 启动定时任务
 */
export const startCronJobs = async () => {
    _.forEach(cronJobs, (cronJob: BaseCronJob) => {
        if (!cronJob.isAutoStart) {
            cronJob.job.start();
        }
    });
};
