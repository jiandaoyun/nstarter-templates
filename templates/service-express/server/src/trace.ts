import { register as registerTracingHooks } from 'import-in-the-middle/register-hooks.mjs';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-proto';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { ExpressLayerType } from '@opentelemetry/instrumentation-express';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { TraceIdRatioBasedSampler, AlwaysOnSampler } from '@opentelemetry/sdk-trace';
import { AsyncLocalStorageContextManager } from '@opentelemetry/context-async-hooks';
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from '@opentelemetry/semantic-conventions';
import { ATTR_HOST_NAME } from '@opentelemetry/semantic-conventions/incubating';

import { ContextProvider } from 'nstarter-core';
import { TraceSDK, NStarterInstrumentation } from 'nstarter-otel-trace';

import { config } from './config.js';
import { pkg } from './pkg.js';

const otelConf = config.system.trace.open_telemetry;

/**
 * 使用配置项 + `NS_TRACE_ENABLED` 环境变量组合启用链路跟踪
 */
const isTraceEnabled = otelConf?.enabled && process.env.NS_TRACE_ENABLED === 'true';

// 请求头参数处理
const headers: Record<string, string> = {
    ...otelConf?.headers
};
if (otelConf?.token) {
    headers['Authorization'] = `Basic ${ otelConf.token }`;
}

// @note 需要在启动过程的最初阶段进行初始化
export const trace = new TraceSDK({
    contextManager: new AsyncLocalStorageContextManager(),
    traceExporter: new OTLPTraceExporter({
        url: otelConf?.endpoint,
        headers,
        concurrencyLimit: 1,
    }),
    instrumentations: [
        getNodeAutoInstrumentations({
            '@opentelemetry/instrumentation-express': {
                enabled: isTraceEnabled,
                ignoreLayers: [],
                ignoreLayersType: [ ExpressLayerType.MIDDLEWARE ],
                requestHook: (span, info) => {
                    const context = ContextProvider.getContext();
                    if (context) {
                        span.setAttribute('request_id', context.traceId);
                    }
                }
            }
        }),
        new NStarterInstrumentation({
            enabled: isTraceEnabled,
            onSpanStart: (span) => {
                console.log('span');
            }
        })
    ],
    resource: resourceFromAttributes({
        [ATTR_SERVICE_NAME]: pkg.name,
        [ATTR_SERVICE_VERSION]: config.version,
        [ATTR_HOST_NAME]: config.hostname,
        'service_env': config.env
    }),
    // @note 生产服务建议启用采样策略，合理控制观测采集资源开销
    sampler: otelConf?.sample_ratio ?
        new TraceIdRatioBasedSampler(otelConf?.sample_ratio) : new AlwaysOnSampler(),
});

/**
 * 启动链路跟踪
 */
export const startTrace = () => {
    if (isTraceEnabled) {
        registerTracingHooks();
        trace.start();
    }
};
