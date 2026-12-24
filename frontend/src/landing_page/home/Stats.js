import React from "react";
import { Link } from "react-router-dom";

const dashboardUrl =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001/";

function Stats() {
  return (
    <div className="container p-3">
      <div className="row p-5">
        <div className="col-6 p-5">
          <h1 className="fs-2 mb-5">Trust with confidence</h1>
          <h2 className="fs-4">Customer-first always</h2>
          <p className="text-muted">
            EquityX is built around the investor: clear numbers, clear charges
            and your money always in view.
          </p>
          <h2 className="fs-4">No spam or gimmicks</h2>
          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.
          </p>
          <h2 className="fs-4">The EquityX universe</h2>
          <p className="text-muted">
            Not just an app, but a whole ecosystem. Trading, reports, mutual
            funds and learning work together, so each one fits your needs.
          </p>
          <h2 className="fs-4">Do better with money</h2>
          <p className="text-muted">
            With gentle reminders and trading limits, we don't just facilitate
            transactions, but actively help you do better with your money.
          </p>
        </div>
        <div className="col-6 p-5">
          <img
            src="media/images/ecosystem.svg"
            alt="EquityX products"
            style={{ width: "90%" }}
          />
          <div className="text-center">
            <Link to="/product" className="mx-5" style={{ textDecoration: "none" }}>
              Explore our products{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
            <a
              href={dashboardUrl}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              Try EquityX Trade demo{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
