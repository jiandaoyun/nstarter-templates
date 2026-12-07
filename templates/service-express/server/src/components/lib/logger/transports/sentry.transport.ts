import _ from 'lodash';
import type { TransportStreamOptions } from 'winston-transport';
import Transport from 'winston-transport';
import type { SeverityLevel, NodeOptions} from '@sentry/node';
import { init, withScope, captureException, captureMessage } from '@sentry/node';
import { config } from '../../../../config.js';

interface SentryTransportOptions extends TransportStreamOptions, NodeOptions {}

const sentryLevelMap: Record<string, SeverityLevel> = {
    debug: 'debug',
    info: 'info',
    warn: 'warning',
    error: 'error'
};

// 沿用 Sentry 10 的默认采集范围。
const deniedRequestFields = { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] };

export class SentryTransport extends Transport {
    private readonly _dsn?: string;

    constructor(options: SentryTransportOptions) {
        super(options);
        this._dsn = options.dsn;
        init({
            dsn: this._dsn,
            release: config.version,
            environment: config.env,
            serverName: config.hostname,
            // 全局 TracerProvider 由应用的 OpenTelemetry 组件管理。
            enableOpenTelemetrySetup: false,
            dataCollection: {
                userInfo: false,
                cookies: false,
                httpBodies: [],
                httpHeaders: deniedRequestFields,
                urlQueryParams: deniedRequestFields,
                databaseQueryData: false,
                queues: false,
                graphQL: { document: false, variables: false },
                genAI: { inputs: false, outputs: false }
            },
            integrations: (integrations) =>
                // prevent from exit
                // @see https://github.com/getsentry/sentry-javascript/issues/1661#issuecomment-430666925
                integrations.filter((integration) => (
                    integration.name !== 'OnUncaughtException'
                ))
        });
    }

    public log(info: any, callback: () => void): void {
        setImmediate(() => {
            this.emit('logged', info);
        });
        const level = _.get(sentryLevelMap, info[Symbol.for('level')], 'error');
        // @see https://github.com/winstonjs/winston#streams-objectmode-and-info-objects
        if (info.error) {
            // error info
            withScope((scope) => {
                scope.setLevel(level);
                captureException(info.error);
            });
        } else {
            // string info
            captureMessage(info.message, level);
        }
        return callback();
    }
}
