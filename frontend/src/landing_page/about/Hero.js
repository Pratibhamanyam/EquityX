import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          EquityX makes investing simple and transparent.
          <br />
          One place to track, trade and learn.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            EquityX started with one goal: to remove the barriers that traders
            and investors face in terms of cost, support, and technology.
          </p>
          <p>
            Flat pricing and technology built in-house keep the experience fast,
            clear and affordable.
          </p>
          <p>
            The dashboard brings your watchlist, orders, holdings, positions and
            funds together in a single view.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            Alongside the platform, EquityX offers open learning material and a
            community to help retail traders and investors.
          </p>
          <p>
            <Link to="/product" style={{ textDecoration: "none" }}>
              EquityX Learn
            </Link>{" "}
            explains the stock market in short lessons, from the basics to
            advanced trading.
          </p>
          <p>
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our blog.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
