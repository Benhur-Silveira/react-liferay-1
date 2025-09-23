import React from "react";
import { useDrag } from "react-dnd";

const CardInGrid = ({ id, text, index }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "card-in-grid",
    item: { id, index },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: "grab",
        padding: "8px",
        margin: "4px",
        backgroundColor: "#f5f5f5",
        border: "1px solid #ccc",
        borderRadius: "4px",
        textAlign: "center",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        height: "100%",
        width: "calc(100% - 8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {text}
    </div>
  );
};

export default CardInGrid;
