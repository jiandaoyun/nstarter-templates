import { AbstractEntity } from 'nstarter-entity';

import { IServerConf } from './server.config.js';
import { IStorageConf } from './storage.config.js';
import { ISystemConf } from './system.config.js';
import { IComponentsConf } from './components.config.js';

/**
 * 配置对象实体
 */
export class AppConfig extends AbstractEntity {
    env: string;
    hostname: string;
    version: string;
    includes?: string[];

    server: IServerConf;
    storage: IStorageConf;
    system: ISystemConf;
    components: IComponentsConf;
}

export {
    IServerConf,
    IStorageConf,
    ISystemConf,
    IComponentsConf
};
