// EdgeWorker 4242 — answers /geo at the edge, serves the product of the day, and tags every response.
const PRODUCT_OF_THE_DAY = 42

export function onClientRequest(request) {
  if (request.path === '/geo') {
    // No origin involved: the edge server writes the response itself.
    const country = request.userLocation.country ?? 'unknown'
    request.respondWith(200, { 'Content-Type': ['application/json'] }, JSON.stringify({ country }))
    return
  }
  if (request.path === '/today') {
    // The visitor still sees /today; the content comes from another path.
    request.route({ path: `/product/${PRODUCT_OF_THE_DAY}` })
  }
}

export function onClientResponse(request, response) {
  response.setHeader('X-Country', request.userLocation.country ?? 'unknown')
}
