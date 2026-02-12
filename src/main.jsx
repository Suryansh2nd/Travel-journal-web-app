import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Header from "./Components/Header.jsx";
import Entry from "./Components/Entry.jsx";
import mountFujiImg from "./Images/Mount-fuji.jpg";
import data from "./data.js";

const entryElements = data.map((entry) => {
  return (
    <Entry
    key = {entry.id}
    entry = {entry}
    />
  );
});

ReactDOM.createRoot(document.getElementById("root")).render(

  
  <>
    <Header />
    <main className="container">
      {entryElements}
    </main>
  </>,
);
