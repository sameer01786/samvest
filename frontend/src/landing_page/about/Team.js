import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">Our approach</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-12 p-3">
          <p>
            SamVest is focused on making market and portfolio information
            straightforward to explore. Our tools are designed to keep the
            experience clear, useful, and approachable.
          </p>
          <p>
            This demo showcases sample data and is not connected to a live
            brokerage account.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
