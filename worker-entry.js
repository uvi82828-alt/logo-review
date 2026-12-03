import openNextWorker, { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from './.open-next/worker.js';

// 重新导出 Durable Object 类（wrangler 配置中 durable_objects.bindings 引用的类必须在入口导出）
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge };

function isHttpRequest(request) {
  const url = new URL(request.url);
  if (url.protocol === 'http:') return true;

  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (forwardedProto === 'http') return true;

  const cfVisitor = request.headers.get('cf-visitor');
  if (cfVisitor && cfVisitor.includes('"scheme":"http"')) return true;

  return false;
}

export default {
  async fetch(request, env, ctx) {
    if (isHttpRequest(request)) {
      const httpsUrl = new URL(request.url);
      httpsUrl.protocol = 'https:';
      return Response.redirect(httpsUrl.toString(), 301);
    }

    return openNextWorker.fetch(request, env, ctx);
  },
};
