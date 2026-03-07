import React from "react";
import "./StatsSection.css";

const StatsSection = () => {
  return (
    <section className="stats-section">
      <div className="stats-container">
        
        <div className="stats-left">
          <h2>
            We provide <br />
            reliable electronic <br />
            supply solutions
          </h2>
        </div>

        <div className="stats-right">
          <div className="stat-box">
            <h3>48+</h3>
            <p>Years of experience</p>
          </div>

          <div className="stat-box">
            <h3>200+</h3>
            <p>Employees</p>
          </div>

         

          <div className="stat-box">
            <h3>3</h3>
            <p>Offices</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default StatsSection;