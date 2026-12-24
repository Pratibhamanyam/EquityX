import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img
            src="media/images/education.svg"
            alt="Market education"
            style={{ width: "70%" }}
          />
        </div>
        <div className="col-6">
          <h1 className="mb-3 fs-2">Free and open market education</h1>
          <p>
            EquityX Learn, a free set of stock market lessons covering
            everything from the basics to advanced trading.
          </p>
          <Link to="/product" style={{ textDecoration: "none" }}>
            EquityX Learn{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>
          <p className="mt-5">
            EquityX Community, a place to ask and answer all your market related
            queries.
          </p>
          <span>
            EquityX Community{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Education;
