import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, describe, it } from 'node:test';
import { mongodbComponent } from '../../../src/components/index.js';
import type { IUserModel } from '../../../src/models/index.js';
import { userModel } from '../../../src/models/user.model.js';
import { userRepo } from '../../../src/repositories/index.js';

describe('UserRepo', () => {
    const testUser: IUserModel = {
        username: `test-${ randomUUID() }`,
        nickname: 'test',
        password: '!passw0rd',
        salt: 'sa1t'
    };
    const lookupUsername = `${ testUser.username }-lookup`;

    before(async () => {
        await mongodbComponent.init();
    });

    after(async () => {
        try {
            await userModel.deleteMany({ username: { $in: [testUser.username, lookupUsername] } });
        } finally {
            await mongodbComponent.shutdown();
        }
    });

    it('createOne: returns the created user', async () => {
        const user = await userRepo().createOne(testUser);
        assert.equal(user.username, testUser.username);
    });

    it('findOneByUsername: looks up an existing user', async () => {
        await userModel.create({ ...testUser, username: lookupUsername });
        const user = await userRepo().findOneByUsername(lookupUsername);
        assert.equal(user?.username, lookupUsername);
    });
});
