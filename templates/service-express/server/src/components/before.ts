import _ from 'lodash';
//#module grpc_server|grpc_client
import path from 'node:path';
import { serverDir } from '../pkg.js';
//#endmodule grpc_server|grpc_client
import { Logger, RequestLogger, ContextProvider } from 'nstarter-core';
import { defaultTransports, reqMetaFormatter, requestTransports } from './lib/logger/index.js';
import { Context } from '../context.js';
//#module grpc_server|grpc_client
import { loadProtoPackage } from 'nstarter-grpc';
//#endmodule grpc_server|grpc_client

export const beforeLoad = () => {
    // 初始化上下文
    ContextProvider.initialize(Context);

    // 初始化日志记录
    _.forEach(defaultTransports, (transport) => {
        Logger.registerTransport(transport);
    });
    _.forEach(requestTransports, (transport) => {
        RequestLogger.registerTransport(transport);
    });

    RequestLogger.setMetaFormatter(reqMetaFormatter);

    //#module grpc_server|grpc_client
    // 加载 grpc proto buf 定义
    loadProtoPackage({
        protoPath: path.join(serverDir, 'resources/grpc/worker.proto'),
        package: 'worker'
    });
    //#endmodule grpc_server|grpc_client
};
