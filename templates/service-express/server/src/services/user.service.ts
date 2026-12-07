import { service } from 'nstarter-core';
import { repoSession, transaction } from 'nstarter-mongodb';
import { cacheGet, cacheKey } from 'nstarter-cache';
import type { IUserModel } from '../models/index.js';
import { userRepo } from '../repositories/index.js';
import { userCacheManager } from '../cache/index.js';

@service()
export class UserService {
    public async userCreate(user: IUserModel) {
        return await userRepo().createOne(user);
    }

    @transaction()
    public async userCreateTransaction(
        admin: IUserModel, member: IUserModel, @repoSession sess?: never
    ) {
        await userRepo(sess).createOne(admin);
        await userRepo(sess).createOne(member);
    }

    @cacheGet(userCacheManager)
    public async findUserByUsername(@cacheKey username: string): Promise<IUserModel | null> {
        return await userRepo().findOneByUsername(username);
    }
}
