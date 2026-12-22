// Writes one JSON object for each event, so that people and tools can search the logs.
// Never log passwords, tokens or what a patient wrote.
export function log(event: string, details: Record<string, unknown> = {}): void {
  console.log(JSON.stringify({ time: new Date().toISOString(), event, ...details }));
}
