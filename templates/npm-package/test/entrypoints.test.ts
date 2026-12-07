import assert from 'node:assert/strict';
import { findPackageJSON } from 'node:module';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

test('package: loads the CommonJS and ESM entry points', async () => {
    const manifest = findPackageJSON(pathToFileURL(__filename));
    assert.ok(manifest);
    const { name: packageName } = require(manifest);
    assert.ok(require(packageName));
    assert.ok(await import(packageName));
});
