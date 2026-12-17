
import { useEffect, useState } from "react";

function Dashboard() {
  const [robots, setRobots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/robots")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch robots");
        }
        return response.json();
      })
      .then((data) => {
        setRobots(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load robot data.");
        setLoading(false);
      });
  }, []);

  const activeRobots = robots.filter(
    (robot) => robot.status === "Active"
  ).length;

  const chargingRobots = robots.filter(
    (robot) => robot.status === "Charging"
  ).length;

  const offlineRobots = robots.filter(
    (robot) => robot.status === "Offline"
  ).length;

  const stats = [
    { label: "Total Robots", value: robots.length },
    { label: "Active", value: activeRobots },
    { label: "Charging", value: chargingRobots },
    { label: "Offline", value: offlineRobots },
  ];

  return (
    <main className="dashboard-page">

      {/* HEADER */}
      <header className="topbar">
        <div>
          <p className="eyebrow">COMMAND CENTER</p>
          <h2>Fleet Overview</h2>
          <p className="subtitle">
            Monitor and manage your robotic fleet in real time.
          </p>
        </div>

        <div className="live-status">
          <span className="status-dot"></span>
          Live System
        </div>
      </header>

      <section className="dashboard-content">

        {loading && (
          <div className="loading-message">
            Loading robot data...
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {/* FLEET STATISTICS */}
            <div className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.label}>
                  <p>{stat.label}</p>
                  <h3>{stat.value.toString().padStart(2, "0")}</h3>
                </div>
              ))}
            </div>

            {/* ROBOT LIST */}
            <section className="robot-section">
              <h3>Robot Fleet</h3>

              {robots.length === 0 ? (
                <div className="empty-message">
                  No robots found. Add your first robot to get started.
                </div>
              ) : (
                <div className="robot-list">
                  {robots.map((robot) => {
                    const statusClass =
                      robot.status.toLowerCase();

                    return (
                      <article className="robot-card" key={robot._id}>

                        <div>
                          <h4>{robot.name}</h4>
                          <p className="robot-id">
                            ID: {robot.id}
                          </p>
                        </div>

                        <div>
                          <span className={`robot-status ${statusClass}`}>
                            {robot.status}
                          </span>
                        </div>

                        <div className="robot-battery">
                          <div className="battery-track">
                            <div
                              className={`battery-fill ${
                                robot.battery <= 20 ? "low"
                                : robot.battery <=50
                                ? "medium"
                                : "strong" 
                              }`}
                              style={{
                                width: `${Math.max(
                                  0,
                                  Math.min(100, robot.battery)
                                )}%`,
                              }}
                            ></div>
                          </div>

                          <strong>{robot.battery}%</strong>
                        </div>

                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

      </section>
    </main>
  );
}

export default Dashboard;