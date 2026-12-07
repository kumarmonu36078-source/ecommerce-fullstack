import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const SalesCharts = () => {
  const worldwideSalesRef = useRef(null);
  const salesRevenueRef = useRef(null);

  useEffect(() => {
    // Worldwide Sales Chart
    const worldwideChart = new Chart(worldwideSalesRef.current, {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Worldwide Sales",
            data: [12, 19, 10, 25, 18, 30],
            backgroundColor: "#EB1616",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    // Sales & Revenue Chart
    const salesChart = new Chart(salesRevenueRef.current, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Sales",
            data: [10, 20, 15, 30, 25, 35],
            borderColor: "#EB1616",
            backgroundColor: "rgba(235,22,22,.2)",
            fill: true,
            tension: 0.4,
          },
          {
            label: "Revenue",
            data: [8, 15, 12, 22, 20, 28],
            borderColor: "#0dcaf0",
            backgroundColor: "rgba(13,202,240,.2)",
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    return () => {
      worldwideChart.destroy();
      salesChart.destroy();
    };
  }, []);

  return (
    <div className="container-fluid pt-4 px-4">
      <div className="row g-4">
        {/* Worldwide Sales */}
        <div className="col-sm-12 col-xl-6">
          <div className="bg-secondary rounded p-4">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h6 className="mb-0">Worldwide Sales</h6>
              <a href="/">Show All</a>
            </div>

            <div style={{ height: "320px" }}>
              <canvas ref={worldwideSalesRef}></canvas>
            </div>
          </div>
        </div>

        {/* Sales & Revenue */}
        <div className="col-sm-12 col-xl-6">
          <div className="bg-secondary rounded p-4">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h6 className="mb-0">Sales & Revenue</h6>
              <a href="/">Show All</a>
            </div>

            <div style={{ height: "320px" }}>
              <canvas ref={salesRevenueRef}></canvas>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesCharts;