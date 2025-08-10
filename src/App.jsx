import React from "react";
import data from "./db/task.json";
import "./App.scss";
import { Task } from "./components/task/task.jsx";

const App = () => {
  const { tasks } = data;

  return (
    <div className="app">
      <h1 className="product-0">Our Products</h1>
      <div className="product-list">
        {tasks.map((task) => (
          <Task key={task.id} data={task} />
        ))}
      </div>
    </div>
  );
};

export default App;
