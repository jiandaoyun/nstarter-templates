import assert from 'node:assert/strict';
import { name } from '../package.json';

describe('package entry points', () => {
    it('loads the published CommonJS and ES modules', async () => {
        assert.ok(require(name));
        assert.ok(await import(name));
    });
});
