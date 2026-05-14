import _ from 'lodash';
import type { TransportStreamOptions } from 'winston-transport';
import Transport from 'winston-transport';
import type { SeverityLevel, NodeOptions} from '@sentry/node';
import { init, withScope, captureException, captureMessage } from '@sentry/node';
import { LEVEL } from 'triple-beam';
import { config } from '../../../../config';

interface SentryTransportOptions extends TransportStreamOptions, NodeOptions {}

const sentryLevelMap: Record<string, SeverityLevel> = {
    debug: 'debug',
    info: 'info',
    warn: 'warning',
    error: 'error'
};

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
            // Sentry 在这里仅作为日志错误上报通道，避免 v10 默认接管 OpenTelemetry 全局 TracerProvider。
            skipOpenTelemetrySetup: true,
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
        const level = _.get(sentryLevelMap, info[LEVEL], 'error');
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
