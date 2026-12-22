export function requestLogger(req, res, next) {
  const started = performance.now();

  // The status is known only after the response has been sent.
  res.on("finish", () => {
    const duration = (performance.now() - started).toFixed(1);
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration} ms`);
  });

  next();
}
