import { useState } from "react";
import elements from "./data/elements.json";
import PeriodicTableGrid from "./components/PeriodicTableGrid";
import "./App.css";

function App() {
  return (
    <>
      {/* <ElementTile element={{ number: 1, symbol: "H" }} /> */}
      <PeriodicTableGrid data={elements.elements} />
    </>
  );
}

export default App;
