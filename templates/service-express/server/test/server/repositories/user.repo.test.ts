import { randomUUID } from 'node:crypto';
import { strict as assert } from 'node:assert';
import { userRepo } from '../../../src/repositories';
import { userModel } from '../../../src/models/user.model';

import type { IUserModel } from '../../../src/models';

describe('UserRepo', () => {
    const testUser: IUserModel = {
        username: `test-${ randomUUID() }`,
        nickname: 'test',
        password: '!passw0rd',
        salt: 'sa1t'
    };

    it('createOne', async () => {
        const newUser = await userRepo().createOne(testUser);
        assert.equal(newUser.username, testUser.username);
    });

    it('findOneByUsername', async () => {
        const user = await userRepo().findOneByUsername(testUser.username);
        assert.equal(user?.username, testUser.username);
    });

    after(async () => {
        await userModel.deleteMany({ username: testUser.username });
    });
});
