/** Illustrates the idea behind the project. The log lines are made-up sample data. */
const lines = [
  ['INFO', 'order-api', 'POST /orders accepted'],
  ['WARN', 'payment-svc', 'pool at 48 of 50 connections'],
  ['ERROR', 'payment-svc', 'timeout waiting for connection'],
  ['INFO', 'order-api', 'GET /orders 200'],
  ['ERROR', 'order-api', '504 from payment-svc'],
  ['ERROR', 'payment-svc', 'timeout waiting for connection'],
]

export default function LogPreview() {
  return (
    <figure className="log">
      <div className="log-lines" aria-label="Sample log lines">
        {lines.map(([level, service, message], i) => (
          <div key={i} className={`log-line is-${level.toLowerCase()}`}>
            <span>{level}</span>
            <span>{service}</span>
            <span>{message}</span>
          </div>
        ))}
        <div className="log-scan" aria-hidden="true" />
      </div>
      <div className="log-finding glass">
        <h3>Likely cause</h3>
        <p>payment-svc ran out of database connections, so order-api calls to it timed out.</p>
      </div>
      <figcaption>Illustration with sample data</figcaption>
    </figure>
  )
}
