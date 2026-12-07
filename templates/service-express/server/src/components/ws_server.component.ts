import type { Server as SocketServer } from 'socket.io';
import { BaseComponent, component, injectComponent } from 'nstarter-core';

import { WebSocket } from './lib/websocket/socket.js';
import type { RedisComponent } from './redis.component.js';
import type { HttpServerComponent } from './http_server.component.js';

@component()
export class WsServerComponent extends BaseComponent {
    private _server: SocketServer;

    @injectComponent()
    private _redisComponent: RedisComponent;

    @injectComponent()
    private _httpServerComponent: HttpServerComponent;

    public async init() {
        if (!this._server) {
            // 等待redis ready.
            await this._redisComponent.waitForReady();
            const redis = this._redisComponent.redis,
                httpServer = this._httpServerComponent.server;
            this._server = WebSocket.createServer(redis, httpServer);
            this.setReady(true);
        }
    }

    public get server() {
        return this._server;
    }

    public async shutdown() {
        this._server.close();
    }
}
