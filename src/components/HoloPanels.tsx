/** Floating glass panels around the desk: a Java endpoint, and the path a request takes. */
export default function HoloPanels() {
  return (
    <>
      <div className="layer" data-depth="-0.1" data-sway="26">
        <pre className="holo holo-code glass">
          <span className="holo-note">@GetMapping</span>{'("/accounts/{id}")\n'}
          <span className="holo-key">public</span>{' Mono<Account> find(\n    '}
          <span className="holo-note">@PathVariable</span>{' String id) {\n  '}
          <span className="holo-key">return</span>{' accounts.findById(id);\n}'}
        </pre>
      </div>
      <div className="layer" data-depth="-0.2" data-sway="44">
        <ol className="holo holo-path glass">
          <li>React</li>
          <li>Spring Boot</li>
          <li>Kafka</li>
          <li>MongoDB</li>
        </ol>
      </div>
    </>
  )
}
