import { createServer, type IncomingHttpHeaders } from 'node:http';
import type { Readable } from 'node:stream';
import getRawBody from 'raw-body';

async function handleRequest(req: Readable & { headers: IncomingHttpHeaders }, requestId?: string) {
    try {
        const body = JSON.parse(await getRawBody(req, {
            length: req.headers['content-length'],
            limit: '64kb',
            encoding: 'utf-8'
        }));
        return { status: 200, body: JSON.stringify({ ...body, aliyun_function_req_id: requestId }) };
    } catch (error) {
        const err = error as Error & { code?: string };
        return { status: 400, body: JSON.stringify({ code: err.code ?? -1, message: err.message }) };
    }
}

createServer(async (req, res) => {
    if (req.method !== 'POST') {
        res.writeHead(405, { Allow: 'POST' }).end();
        return;
    }
    const requestId = req.headers['x-fc-request-id'];
    const result = await handleRequest(req, typeof requestId === 'string' ? requestId : undefined);
    res.writeHead(result.status, { 'content-type': 'application/json' }).end(result.body);
}).listen(9000, '0.0.0.0');
