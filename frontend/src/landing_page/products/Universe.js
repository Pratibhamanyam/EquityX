import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The EquityX Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <h4>EquityX Baskets</h4>
          <p className="text-small text-muted">Thematic investment baskets</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <h4>EquityX Options</h4>
          <p className="text-small text-muted">Options strategy builder</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <h4>EquityX Bonds</h4>
          <p className="text-small text-muted">Bonds and fixed income</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <h4>EquityX Insights</h4>
          <p className="text-small text-muted">Research and stock screeners</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <h4>EquityX Algo</h4>
          <p className="text-small text-muted">Automated trading strategies</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <h4>EquityX Insure</h4>
          <p className="text-small text-muted">Insurance made simple</p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;
