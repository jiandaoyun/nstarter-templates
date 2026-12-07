import { queueFactory } from 'nstarter-rabbitmq';
import { amqp } from '../../../components/index.js';

/**
 * 队列任务示例
 */
export const demoQueue = queueFactory<string>(amqp.connection, {
    name: 'demo:normal',
    maxLength: 10,
    prefetch: 1
});
