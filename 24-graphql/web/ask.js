// Sends a query to the API and gives back the data.
export async function ask(query, variables = {}, { key, url = "/graphql" } = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/graphql-response+json",
      ...(key && { Authorization: `Bearer ${key}` }),
    },
    body: JSON.stringify({ query, variables }),
  });

  const { data, errors = [] } = await response.json();
  for (const { message, path } of errors) console.warn(path?.join(".") ?? "query", message);
  if (!data) throw new Error(errors[0]?.message ?? "The shop doesn't answer.");
  return data;
}

// Calls onData for each new answer of a subscription. The returned function ends it.
export function listen(query, variables, onData, url = "/graphql") {
  const source = new EventSource(`${url}?${new URLSearchParams({ query, variables: JSON.stringify(variables) })}`);
  source.addEventListener("next", (event) => onData(JSON.parse(event.data)));
  source.addEventListener("complete", () => source.close());
  return () => source.close();
}
