
import { useEffect, useState } from "react";
import { Bot, Search, RefreshCw } from "lucide-react";

function Robots() {
  const [robots, setRobots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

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
        setError("Unable to load robot inventory.");
        setLoading(false);
      });
  }, []);

  // Search robots by name or ID
  const filteredRobots = robots.filter((robot) => {
    const searchText = search.toLowerCase();

    return (
      robot.name.toLowerCase().includes(searchText) ||
      robot.id.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="dashboard-page">

      {/* PAGE HEADER */}
      <header className="topbar">
        <div>
          <p className="eyebrow">FLEET MANAGEMENT</p>
          <h2>Robots</h2>
          <p className="subtitle">
            View and manage all registered robots.
          </p>
        </div>
      </header>

      <section className="dashboard-content">

        {/* INVENTORY HEADER */}
        <div className="inventory-header">
          <div>
            <h3>Robot Inventory</h3>
            <p>{robots.length} registered robots</p>
          </div>

          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="loading-message">
            <RefreshCw size={18} />
            Loading robot inventory...
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* ROBOT TABLE */}
        {!loading && !error && (
          <div className="inventory-table-wrapper">

            <table className="inventory-table">

              <thead>
                <tr>
                  <th>ROBOT</th>
                  <th>ROBOT ID</th>
                  <th>STATUS</th>
                  <th>BATTERY</th>
                </tr>
              </thead>

              <tbody>
                {filteredRobots.map((robot) => (
                  <tr key={robot._id}>

                    <td>
                      <div className="robot-name-cell">
                        <div className="robot-table-icon">
                          <Bot size={20} />
                        </div>

                        <strong>{robot.name}</strong>
                      </div>
                    </td>

                    <td>{robot.id}</td>

                    <td>
                      <span
                        className={`robot-status ${robot.status.toLowerCase()}`}
                      >
                        {robot.status}
                      </span>
                    </td>

                    <td>
                      <div className="battery-cell">
                        <div className="battery-track">
                          <div
                            className={`battery-fill ${
                              robot.battery <= 20 ? "low"
                               : robot.battery <= 50
                              ? "medium" : "strong"
                            }`}
                            style={{
                              width: `${Math.max(
                                0,
                                Math.min(100, robot.battery)
                              )}%`,
                            }}
                          />
                        </div>

                        <strong>{robot.battery}%</strong>
                      </div>
                    </td>

                  </tr>
                ))}

                {filteredRobots.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty-table">
                      No matching robots found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        )}

      </section>
    </main>
  );
}

export default Robots;