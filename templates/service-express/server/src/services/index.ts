import core, { getSvc } from 'nstarter-core';
//#module grpc_server
import { TaskHandlerService } from './grpc.service/handler/task.handler.js';
//#endmodule grpc_server
//#module grpc_client
import { TaskClientService } from './grpc.service/client/task.client.js';
//#endmodule grpc_client
import { PingService } from './ping.service.js';
import { PongService } from './pong.service.js';
//#module rabbitmq
import { QueueService } from './queue.service/index.js';
//#endmodule rabbitmq
//#module mongodb
import { UserService } from './user.service.js';
//#endmodule mongodb

// 链路跟踪会替换 core.registerSvc，注册时读取当前实现。
//#module rabbitmq
core.registerSvc(QueueService);
//#endmodule rabbitmq
//#module mongodb
core.registerSvc(UserService);
//#endmodule mongodb
core.registerSvc(PingService);
core.registerSvc(PongService);
//#module grpc_server
core.registerSvc(TaskHandlerService);
//#endmodule grpc_server
//#module grpc_client
core.registerSvc(TaskClientService);
//#endmodule grpc_client

//#module mongodb
export const userService = getSvc<UserService>(UserService);
//#endmodule mongodb
export const pingService = getSvc<PingService>(PingService);
export const pongService = getSvc<PongService>(PongService);
//#module rabbitmq
export const queueService = getSvc<QueueService>(QueueService);
//#endmodule rabbitmq
//#module grpc_server
export const rpcHandlerService = getSvc<TaskHandlerService>(TaskHandlerService);
//#endmodule grpc_server
//#module grpc_client
export const rpcClientService = getSvc<TaskClientService>(TaskClientService);
//#endmodule grpc_client
