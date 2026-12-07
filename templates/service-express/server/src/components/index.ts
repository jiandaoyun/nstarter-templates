import { registerComponent, getComponent } from 'nstarter-core';
import { beforeLoad } from './before.js';

// 组件加载前的前置行为
beforeLoad();

export function loadComponent<T>(componentClass: new () => T): T {
    registerComponent(componentClass);
    return getComponent<T>(componentClass);
}

//#module mongodb
import { MongodbComponent } from './mongodb.component.js';
export const mongodbComponent = loadComponent(MongodbComponent);
export const mongodb = mongodbComponent.db;
//#endmodule mongodb

//#module redis
import { RedisComponent } from './redis.component.js';
export const redisComponent = loadComponent(RedisComponent);
export const redis = redisComponent.redis;
//#endmodule redis

//#module rabbitmq
import { RabbitMqComponent } from './rabbitmq.component.js';
export const rabbitMqComponent = loadComponent(RabbitMqComponent);
export const amqp = rabbitMqComponent.amqp;
//#endmodule rabbitmq

//#module grpc_server
import { GrpcServerComponent } from './grpc_server.component.js';
export const grpcServer = loadComponent(GrpcServerComponent);
//#endmodule grpc_server

//#module grpc_client
import { GrpcClientComponent } from './grpc_client.component.js';
export const grpcClient = loadComponent(GrpcClientComponent);
//#endmodule grpc_client

//#module ws_server
import { WsServerComponent } from './ws_server.component.js';
export const wsServerComponent = loadComponent(WsServerComponent);
//#endmodule ws_server

//#module ws_emitter
import { WsEmitterComponent } from './ws_emitter.component.js';
export const wsEmitter = loadComponent(WsEmitterComponent).emitter;
//#endmodule ws_emitter

//#module i18n
import { I18nComponent } from './i18n.component.js';
export const i18n = loadComponent(I18nComponent).i18n;
//#endmodule i18n

//#module monitor
import { MonitorComponent } from './monitor.component.js';
export const monitorComponent = loadComponent(MonitorComponent);
export const monitor = monitorComponent.monitor;
//#endmodule monitor
