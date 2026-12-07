import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getSvc, registerSvc } from 'nstarter-core';
import { PingService } from '../../../src/services/ping.service.js';
import { PongService } from '../../../src/services/pong.service.js';

test('services: resolve both sides of a circular dependency', async (t) => {
    registerSvc(PingService);
    registerSvc(PongService);
    const ping = getSvc(PingService);
    const pong = getSvc(PongService);
    const pingCall = t.mock.method(ping, 'ping', async () => {});
    const pongCall = t.mock.method(pong, 'pong', () => {});

    ping.pong();
    pong.ping();

    assert.equal(pongCall.mock.callCount(), 1);
    assert.equal(pingCall.mock.callCount(), 1);
    await pingCall.mock.calls[0].result;
});
