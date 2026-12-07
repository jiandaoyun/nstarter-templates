import { Logger } from 'nstarter-core';
import { sleep } from 'nstarter-utils';
import { Consts } from './constants/index.js';

if (import.meta.main) {
    //#module otel_trace
    // 业务模块加载前注册 ESM 链路跟踪钩子。
    const { trace, startTrace } = await import('./trace.js');
    startTrace();
    //#endmodule otel_trace

    await import('./schema.js');
    const {
        //#module mongodb
        mongodbComponent,
        //#endmodule mongodb
        //#module ws_server
        wsServerComponent,
        //#endmodule ws_server
        //#module rabbitmq
        rabbitMqComponent,
        //#endmodule rabbitmq
        //#module redis
        redisComponent,
        //#endmodule redis
        //#module monitor
        monitorComponent,
        //#endmodule monitor
        //#module grpc_server
        grpcServer,
        //#endmodule grpc_server
        //#module i18n
        i18n
        //#endmodule i18n
    } = await import('./components/index.js');
    //#module web
    const { httpServerComponent } = await import('./components/http_server.component.js');
    //#endmodule web
    //#module rabbitmq
    const { startQueueConsumers } = await import('nstarter-rabbitmq');
    const { startQueueProducer, loadQueueConsumers } = await import('./services/queue.service/index.js');
    //#endmodule rabbitmq
    //#module cron
    const { startCronJobs } = await import('./services/cron.service/index.js');
    //#endmodule cron

    process.on('uncaughtException', (err) => {
        Logger.error(err);
        return false;
    });

    class AppManager {
        //#module rabbitmq
        /**
         * 队列服务
         */
        public static async startQueueJobs() {
            await rabbitMqComponent.init();
            loadQueueConsumers();
            await startQueueConsumers();
            await startQueueProducer();
        }
        //#endmodule rabbitmq

        /**
         * 安全关闭服务
         */
        public static async gracefulShutdown() {
            //#module monitor
            monitorComponent.setShutdownState();
            //#endmodule monitor
            // 等待 readinessProbe 进入 fail 状态
            await sleep(Consts.System.SHUTDOWN_WAIT_MS);
            try {
                // 按顺序停止服务
                //#module web
                await httpServerComponent.shutdown();
                //#endmodule web
                //#module ws_server
                await wsServerComponent.shutdown();
                //#endmodule ws_server
                //#module grpc_server
                await grpcServer.shutdown();
                //#endmodule grpc_server
                //#module rabbitmq
                await rabbitMqComponent.shutdown();
                //#endmodule rabbitmq
                //#module mongodb
                await mongodbComponent.shutdown();
                //#endmodule mongodb
                //#module redis
                await redisComponent.shutdown();
                //#endmodule redis
                //#module otel_trace
                await trace.shutdown();
                //#endmodule otel_trace
            } catch (err: any) {
                Logger.error(err);
            } finally {
                // 等待日志记录
                await sleep(1000);
                process.exit(0);
            }
        }

        /**
         * 监听关闭事件，安全退出
         */
        public static listenShutdownEvent() {
            process.on('SIGTERM', async () => {
                await AppManager.gracefulShutdown();
            });
        }

        public static async start() {
            // 基础组件
            //#module mongodb
            await mongodbComponent.init();
            //#endmodule mongodb
            //#module i18n
            await i18n.init();
            //#endmodule i18n

            // 任务调度
            //#module rabbitmq
            await AppManager.startQueueJobs();
            //#endmodule rabbitmq
            //#module cron
            await startCronJobs();
            //#endmodule cron

            // 网络服务
            //#module web
            await httpServerComponent.init();
            //#endmodule web
            //#module ws_server
            await wsServerComponent.init();
            //#endmodule ws_server
            //#module grpc_server
            await grpcServer.init();
            //#endmodule grpc_server

            // 监听关闭事件
            AppManager.listenShutdownEvent();
        }
    }

    await AppManager.start();
}
