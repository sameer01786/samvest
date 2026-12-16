import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          Investing tools designed around you
          <br />
          Now, we are breaking ground with our technology.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            SamVest brings market information and portfolio tools together in
            one accessible place, helping people explore investing with
            confidence.
          </p>
          <p>
            Our focus is on clear design, useful information, and a simple
            experience for investors at every stage.
          </p>
          <p>
            Use the dashboard to review sample holdings, positions, and market
            activity in one place.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            We aim to make the investing experience easier to understand with
            approachable tools and straightforward information.
          </p>
          <p>
            <a href="" style={{ textDecoration: "none" }}>
              SamVest
            </a>
            is built to help you explore markets and keep track of your
            financial goals.
          </p>
          <p>
            And yet, we are always up to something new every day. Catch up on
            new ways to make your investing journey clearer and more informed.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
