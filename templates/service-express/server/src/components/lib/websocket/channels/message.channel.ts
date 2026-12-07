import _ from 'lodash';
import type { Socket } from 'socket.io';
import type { Request } from 'express';

import { BaseChannel } from './base.channel.js';
import { Consts } from '../../../../constants/index.js';

class MessageChannel extends BaseChannel {
    public async connect(socket: Socket) {
        const session = (socket.request as Request).session;
        const user = _.get(session, 'user') as any;
        if (!user) {
            return;
        }
        const roomKey = `${ Consts.System.WS_MSG_ROOM_KEY }${ user._id }`;
        await socket.join(roomKey);
        return roomKey;
    }
}

export const messageChannel = new MessageChannel();
