import React from "react";
import { useDrop } from "react-dnd";
import CardInGrid from "./CardInGrid";

const DropTarget = ({ index, onDrop, card }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ["card", "card-in-grid"],
    drop: (item, monitor) => {
      onDrop(item, index);
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      style={{
        width: "100%",
        height: "100%",
        minHeight: "100px",
        border: `2px dashed ${isOver ? "#38b2ac" : "#ccc"}`,
        backgroundColor: isOver ? "#e6fffa" : "#f9f9f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "8px",
        position: "relative",
        transition: "all 0.2s ease-in-out",
      }}
    >
      {card ? (
        <CardInGrid id={card.id} text={card.text} index={index} />
      ) : (
        `Espaço ${index + 1}`
      )}
    </div>
  );
};

export default DropTarget;
