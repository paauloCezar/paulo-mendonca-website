// Redirects the old *.pages.dev URLs and www to the main domain.
export function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname.endsWith('.pages.dev') || url.hostname === 'www.paulomendonca.dev') {
    url.protocol = 'https:'; url.hostname = 'paulomendonca.dev'; url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  // old .docx résumés were removed, but Pages can keep serving assets of past deploys: send them to the current PDF
  if (/^\/cv\/.+\.docx$/i.test(url.pathname)) return Response.redirect(new URL('/cv/Paulo-Cezar-Curriculo-PT.pdf', url).toString(), 302);
  return next();
}
