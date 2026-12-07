//#module monitor
import { profiler } from 'nstarter-metrics';
//#endmodule monitor
import { MongodbRepo, repoProvider } from 'nstarter-mongodb';
import { userModel } from '../models/index.js';
import type { IUserModel } from '../models/index.js';

class UserRepo extends MongodbRepo {
    public async createOne(user: IUserModel) {
        const docs = await userModel.create([user], {
            session: this._session
        });
        return docs[0].toObject<IUserModel>();
    }

    //#module monitor
    @profiler()
    //#endmodule monitor
    public async findOneByUsername(username: string): Promise<IUserModel | null> {
        return await userModel
            .findOne({ username })
            .setOptions({
                session: this._session,
            })
            .lean(true);
    }
}

export const userRepo = repoProvider<UserRepo>(UserRepo);
