import type { BaseChannel } from './base.channel.js';

import { messageChannel } from './message.channel.js';

export const channels: BaseChannel[] = [
    messageChannel
];
