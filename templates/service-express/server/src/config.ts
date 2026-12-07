import _ from 'lodash';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { RunEnv } from 'nstarter-core';
import { ConfigLoader, ConfigLoadEvents } from 'nstarter-config';
import { AppConfig } from './entities/config/index.js';
import { serverDir } from './pkg.js';
import './schema.js';

const version = _.trim(fs.readFileSync(path.join(serverDir, '../VERSION'), 'utf-8'));
const runEnv = RunEnv[process.env.NODE_ENV as keyof typeof RunEnv] || RunEnv.develop;

const loader = new ConfigLoader(AppConfig, {
    files: [
        // 加载本地可选配置文件 (最高优先级)
        path.join(os.homedir(), '.ns-app/config'),
        // 加载配置文件
        './conf.d/config',
        '../conf.d/config'
    ],
    useEnv: true,
    useHotReload: true,
    useIncludes: true,
    extra: {
        env: runEnv,
        hostname: os.hostname(),
        version
    }
});

loader.on(ConfigLoadEvents.init_failed, (err: Error) => {
    process.exit(1);
});

export const config = loader.initialize().getConfig();
