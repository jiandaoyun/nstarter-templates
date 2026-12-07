const assert = require('node:assert/strict');
const { test } = require('node:test');
const { name: packageName } = require('../package.json');

test('package: loads the CommonJS and ESM entry points', async () => {
    assert.ok(require(packageName));
    assert.ok(await import(packageName));
});
