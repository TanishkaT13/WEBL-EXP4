import React, { useState } from "react";

function Item({ title, body }) {

  const [show, setShow] = useState(false);

  return (
    <div className="item-card">

      <h3>{title}</h3>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Details" : "Show Details"}
      </button>

      {show && <p>{body}</p>}

    </div>
  );
}

export default Item;