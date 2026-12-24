import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <img
              src="media/images/logo.svg"
              alt="EquityX"
              style={{ width: "50%" }}
            />
            <p>&copy; {new Date().getFullYear()} EquityX</p>
          </div>
          <div className="col">
            <p>Company</p>
            <Link to="/about">About</Link>
            <br />
            <Link to="/product">Products</Link>
            <br />
            <Link to="/pricing">Pricing</Link>
            <br />
            <span>Referral programme</span>
            <br />
            <span>Careers</span>
            <br />
            <span>EquityX tech</span>
            <br />
            <span>Press & media</span>
            <br />
            <span>EquityX cares (CSR)</span>
            <br />
          </div>
          <div className="col">
            <p>Support</p>
            <Link to="/support">Contact</Link>
            <br />
            <Link to="/support">Support portal</Link>
            <br />
            <span>EquityX blog</span>
            <br />
            <Link to="/pricing">List of charges</Link>
            <br />
            <span>Downloads & resources</span>
            <br />
          </div>
          <div className="col">
            <p>Account</p>
            <Link to="/signup">Open an account</Link>
            <br />
            <span>Fund transfer</span>
            <br />
            <span>60 day challenge</span>
            <br />
          </div>
        </div>
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            EquityX is a demo project built for learning. It is not a stock
            broker, is not registered with SEBI or any exchange, and does not
            place real orders or hold real money. Prices and holdings shown are
            sample data.
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
