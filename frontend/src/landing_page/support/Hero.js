import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5 " id="supportWrapper">
        <h4>Support Portal</h4>
        <p className="mb-0">Ticket tracking is not available in this demo.</p>
      </div>
      <div className="row p-5 m-3">
        <div className="col-6 p-3">
          <h1 className="fs-3">Browse help topics</h1>
          <ul>
            <li>Track account opening</li>
            <li>Track segment activation</li>
            <li>Intraday margins</li>
            <li>EquityX Trade user manual</li>
          </ul>
        </div>
        <div className="col-6 p-3">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li>Current Takeovers and Delisting - January 2024</li>
            <li>Latest Intraday leverages - MIS &amp; CO</li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
