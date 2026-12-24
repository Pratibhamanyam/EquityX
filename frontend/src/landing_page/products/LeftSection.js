import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src={imageURL} alt={productName} style={{ width: "90%" }} />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            {tryDemo && <a href={tryDemo}>Try Demo</a>}
            {learnMore && (
              <a href={learnMore} style={{ marginLeft: "50px" }}>
                Learn More
              </a>
            )}
          </div>
          <div className="mt-3">
            {googlePlay && (
              <a href={googlePlay}>
                <span className="btn btn-dark">Google Play</span>
              </a>
            )}
            {appStore && (
              <a href={appStore}>
                <span className="btn btn-dark" style={{ marginLeft: "50px" }}>
                  App Store
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
