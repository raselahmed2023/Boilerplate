// Loads the products and delivery areas. This is the only file that uses the network.

const DATA_FOLDER = new URL("../../data/", import.meta.url);
const TIMEOUT_MS = 8000;

export class ApiError extends Error {
  name = "ApiError";
}

async function fetchJson(fileName) {
  let response;
  try {
    response = await fetch(new URL(fileName, DATA_FOLDER), { signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (error) {
    throw new ApiError("We couldn't reach the shop. Check your connection.", { cause: error });
  }

  // fetch only fails when there is no answer at all, so check for error pages too.
  if (!response.ok) {
    throw new ApiError(`The shop has a problem right now (error ${response.status}).`);
  }
  return response.json();
}

export async function fetchShopData() {
  const [products, deliveryAreas] = await Promise.all([
    fetchJson("products.json"),
    fetchJson("delivery-areas.json"),
  ]);
  return { products, deliveryAreas };
}
