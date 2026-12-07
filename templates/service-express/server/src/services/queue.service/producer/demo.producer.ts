import { demoQueue } from '../queue/index.js';
import { queueProducerFactory } from 'nstarter-rabbitmq';

/**
 * 示例队列生产者
 */
export const demoProducer = queueProducerFactory(demoQueue);
