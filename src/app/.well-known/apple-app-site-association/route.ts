// Tells iOS which app.basquet.trade links the Basquet app opens: gift and basket links. Apple's CDN fetches this from the
// US, so the proxy leaves /.well-known out of the country gate. ZCJL3LC558 is the Apple team that signs app.basquet.mobile.
const APP_ID = "ZCJL3LC558.app.basquet.mobile";

export function GET() {
  return Response.json({
    applinks: { details: [{ appIDs: [APP_ID], components: [{ "/": "/gift/*" }, { "/": "/baskets/*" }] }] },
  });
}
