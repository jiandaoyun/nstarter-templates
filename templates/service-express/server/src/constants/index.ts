import * as SystemConsts from './system.js';
//#module rabbitmq
import * as QueueConsts from './queue.js';
//#endmodule rabbitmq

export const Consts = {
    System: SystemConsts,
    //#module rabbitmq
    Queue: QueueConsts
    //#endmodule rabbitmq
};

export {
    SystemConsts,
    //#module rabbitmq
    QueueConsts
    //#endmodule rabbitmq
};
