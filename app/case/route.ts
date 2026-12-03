export function GET(request: Request) {
  const url = new URL(request.url);
  url.pathname = '/examples';
  url.search = '';
  return new Response(null, {
    status: 301,
    headers: { Location: url.toString() },
  });
}
