import { useEffect, useState } from "react";

type ApiState = "checking" | "online" | "offline";

export default function App() {
  const [apiState, setApiState] = useState<ApiState>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/health", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API health check failed");
        setApiState("online");
      })
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setApiState("offline");
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <main>
      <nav aria-label="Primary navigation">
        <a className="brand" href="/">Flightpath</a>
        <span className={`status status--${apiState}`}>
          <span aria-hidden="true" /> API {apiState}
        </span>
      </nav>

      <section className="hero">
        <p className="eyebrow">Flight search, without the turbulence</p>
        <h1>Where will you go next?</h1>
        <p className="lede">
          The booking platform is ready for routes, fares, and the journeys that follow.
        </p>
      </section>

      <section className="search-shell" aria-label="Flight search placeholder">
        <div>
          <span>From</span>
          <strong>Choose an airport</strong>
        </div>
        <div>
          <span>To</span>
          <strong>Choose a destination</strong>
        </div>
        <button type="button" disabled>Search flights</button>
      </section>
    </main>
  );
}