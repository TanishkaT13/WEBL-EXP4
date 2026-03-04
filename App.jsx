import React from "react";
import Item from "./Item";
import "./style.css";

function App() {

  const items = [
    {
      title: "Learn React Basics",
      description: "Understand components, props, and state in React."
    },
    {
      title: "Using Fetch API",
      description: "Fetch data from external APIs inside React applications."
    },
    {
      title: "Component State",
      description: "Manage dynamic UI behavior using React state."
    },
    {
      title: "Reusable Components",
      description: "Break UI into smaller reusable components."
    },
    {
      title: "Modern Web Development",
      description: "Build fast and interactive web applications with React."
    }
  ];

  return (
    <div>
      <h1>Learning Topics</h1>

      {items.map((item, index) => (
        <Item key={index} title={item.title} body={item.description} />
      ))}

    </div>
  );
}

export default App;