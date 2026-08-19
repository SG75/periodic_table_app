import ElementTile from "./ElementTile";

export default function PeriodicTableGrid({ data }) {
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(18,1fr)",
    gap: "7px",
    padding: "20px",
  };

  return (
    <div style={gridStyle}>
      {data.map((element) => {
        if (element.number === 119) return null;
        return <ElementTile key={element.number} element={element} />;
      })}
    </div>
  );
}
