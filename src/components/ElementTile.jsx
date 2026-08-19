import { getCategoryColor } from "../data/categoryColors";

import "./ElementTile.css";

export default function ElementTile({ element }) {
  const elementStyle = {
    gridColumn: element.xpos,
    gridRow: element.ypos,
    backgroundColor: getCategoryColor(element.category),
    width: "100%",
    aspectRatio: "1",
    borderRadius: "10px",
    position: "relative",
    display: "flex",
    alignItems: "center",
    color: "#fff",
    justifyContent: "center",
  };

  const numberStyle = {
    position: "absolute",
    top: "1px",
    right: "5px",
    fontSize: "8px",
  };

  const symbolStyle = {
    fontSize: "18px",
    fontWeight: "bold",
  };
  return (
    <div className="element-tile" style={elementStyle}>
      {/* <span>1</span>
      <span>H</span> */}
      <span style={numberStyle}>{element.number}</span>
      <span style={symbolStyle}>{element.symbol}</span>
    </div>
  );
}
