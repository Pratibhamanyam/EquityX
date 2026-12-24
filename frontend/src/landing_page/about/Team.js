import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">The project</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/mark.svg"
            alt="EquityX"
            style={{ width: "40%" }}
          />
          <h4 className="mt-5">EquityX</h4>
          <h6>Stock trading platform</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            EquityX is a full-stack stock trading platform with a public
            website, a trading dashboard and an API.
          </p>
          <p>
            It is built with React, Node.js, Express and MongoDB, with charts
            for holdings and the watchlist.
          </p>
          <p>
            It is a demo project. Prices are sample data and no real orders are
            placed.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
