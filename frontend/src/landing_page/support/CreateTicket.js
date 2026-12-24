import React from "react";

const accountTopics = [
  "Online Account Opening",
  "Offline Account Opening",
  "Company, Partnership and HUF Account Opening",
  "NRI Account Opening",
  "Charges at EquityX",
  "EquityX 3-in-1 Account",
  "Getting Started",
];

function CreateTicket() {
  return (
    <section className="container my-5">
      <h2 className="fs-3">Account opening topics</h2>
      <p className="text-muted">
        Ticket submission is not connected in this learning demo. These topics
        are shown for reference only.
      </p>
      <ul className="list-unstyled">
        {accountTopics.map((topic) => (
          <li className="mb-2" key={topic}>
            {topic}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CreateTicket;
