/* eslint-disable react/display-name */
/* eslint-disable react/prop-types */
import { useState, useCallback, memo, useRef, Fragment } from "react";
import "./skeleton.scss";
import { Tooltip } from "../components/tooltip/tooltip";

// Dados iniciais
const listaServicos = Array.from({ length: 10 }, (_, index) => ({
  id: `card-${index + 1}`,
  name: `Serviço ${index + 1}`,
  description: `Descrição do serviço ${index + 1}`,
}));

// Componente para o card da sidebar
const SidebarCard = memo(
  ({ card, onDragStart, onDragEnd, isActive, onAddCard }) => (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      data-active={isActive}
      className="card-draggable"
      role="button"
      aria-label={`Arraste o serviço ${card.name}`}
    >
      <div className=" d-flex justify-content-between w-100">
        <span>{card.name}</span>
        <Tooltip text="Adicionar serviço" position="top">
          <button
            type="button"
            className="container-icon-dash"
            data-toggle="tooltip"
            data-placement="top"
            onClick={onAddCard}
          >
            <span
              className="material-symbols-outlined"
              style={{ color: "#00995C" }}
            >
              dashboard_customize
            </span>
          </button>
        </Tooltip>
      </div>
    </div>
  )
);

// Componente para o card do grid
const GridCard = memo(
  ({
    card,
    index,
    onDrop,
    onDragOver,
    onDragStart,
    onDragEnd,
    onRemove,
    isHovered,
    isActive,
  }) => {
    return (
      <div className="position-relative d-flex">
        <div
          data-active={isActive}
          id={index}
          onDrop={onDrop}
          onDragOver={onDragOver}
          draggable={!!card}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          className={`position-relative grid-card ${
            card ? "card-draggable" : "card-droppable"
          }`}
          data-hovered={isHovered}
          role="region"
          aria-label={
            card
              ? `Serviço ${card.name}`
              : `Área para arrastar serviço ${index + 1}`
          }
        >
          {isHovered && !card ? (
            <span
              className="material-symbols-outlined"
              style={{ color: "#00995C" }}
            >
              dashboard_customize
            </span>
          ) : (
            card?.name || ""
          )}
          {card && (
            <span
              className="material-symbols-outlined position-absolute text-red"
              style={{ top: 5, right: 5, cursor: "pointer", zIndex: 11 }}
              onClick={onRemove}
              aria-label={`Remover serviço ${card.name}`}
            >
              delete
            </span>
          )}
        </div>
        {isHovered && card && <div className="pipe"></div>}
      </div>
    );
  }
);

export const FusePage = () => {
  const previewRef = useRef(null);
  const [cards, setCards] = useState(listaServicos);
  const [grid, setGrid] = useState(Array(12).fill(null));
  const [cardHover, setCardHover] = useState(null);
  const [cardDraggedData, setCardDraggedData] = useState(null);

  const handleDragStart = useCallback(
    (e, card, sourceType, sourceIndex = null) => {
      e.dataTransfer.setData("card-id", card.id);
      e.dataTransfer.setData("source-type", sourceType);
      e.dataTransfer.setData("source-index", sourceIndex);
      setCardDraggedData(card);

      if (previewRef.current) {
        e.dataTransfer.setDragImage(previewRef.current, 50, 20);
      }
    },
    []
  );

  const handleDragEnd = useCallback(() => {
    setCardHover(null);
    setCardDraggedData(null);
  }, []);

  const handleDrop = useCallback(
    (e, targetIndex) => {
      e.preventDefault();
      setCardHover(null);
      setCardDraggedData(null);
      const cardId = e.dataTransfer.getData("card-id");
      const sourceType = e.dataTransfer.getData("source-type");
      const sourceIndex = parseInt(e.dataTransfer.getData("source-index"), 10);

      if (!cardId || !sourceType) return;

      let draggedCard = null;

      if (sourceType === "sidebar") {
        draggedCard = cards.find((c) => c.id === cardId);
        if (!draggedCard || grid[targetIndex]) return;

        setCards((prev) => prev.filter((c) => c.id !== cardId));
        setGrid((prev) => {
          const newGrid = [...prev];
          newGrid[targetIndex] = draggedCard;
          return newGrid;
        });
      } else if (sourceType === "grid") {
        draggedCard = grid[sourceIndex];
        const targetCard = grid[targetIndex];

        if (!draggedCard || sourceIndex === targetIndex) return;

        if (!targetCard) {
          setGrid((prev) => {
            const newGrid = [...prev];
            const targetCard = newGrid[targetIndex];
            newGrid[targetIndex] = draggedCard;
            newGrid[sourceIndex] = targetCard;
            return newGrid;
          });
        } else {
          setGrid((prev) => {
            const newGrid = [...prev];
            newGrid.splice(sourceIndex, 1);
            newGrid.splice(targetIndex, 0, draggedCard);
            while (newGrid.length < 12) {
              newGrid.push(null);
            }
            return newGrid;
          });
        }
      }
    },
    [cards, grid]
  );

  const allowDrop = useCallback((e) => {
    e.preventDefault();
    setCardHover(+e.currentTarget.id);
  }, []);

  const handleRemoveFromGrid = useCallback((index) => {
    setGrid((prev) => {
      const newGrid = [...prev];
      const removedCard = newGrid[index];
      newGrid[index] = null;
      if (removedCard) {
        setCards((prevCards) => {
          const newCards = [...prevCards, removedCard].sort((a, b) => {
            const idA = parseInt(a.id.split("-")[1], 10);
            const idB = parseInt(b.id.split("-")[1], 10);
            return idA - idB;
          });
          return newCards;
        });
      }
      return newGrid;
    });
  }, []);

  const handleAddFromGrid = (card) => {
    const aux = [...grid];
    for (let index = 0; index < aux.length; index++) {
      if (!aux[index]) {
        aux[index] = card;
        setGrid(aux);
        setCards((prev) => prev.filter((c) => c.id !== card.id));
        break;
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex gap-4">
        {/* Grid */}
        <div
          className="grid-containers"
          role="grid"
          aria-label="Grade de serviços"
        >
          {grid.map((card, index) => (
            <GridCard
              key={index}
              card={card}
              isActive={card?.id === cardDraggedData?.id}
              index={index}
              onDrop={(e) => handleDrop(e, index)}
              onDragOver={allowDrop}
              onDragStart={(e) =>
                card && handleDragStart(e, card, "grid", index)
              }
              onDragEnd={handleDragEnd}
              onRemove={() => handleRemoveFromGrid(index)}
              isHovered={
                cardHover === index && card?.id !== cardDraggedData?.id
              }
            />
          ))}
        </div>

        {/* Sidebar */}
        <div
          className="siderbar-container"
          role="list"
          aria-label="Lista de serviços disponíveis"
        >
          {cards.map((card) => (
            <div key={card.id} className="position-relative">
              <SidebarCard
                card={card}
                onDragStart={(e) => handleDragStart(e, card, "sidebar")}
                onDragEnd={handleDragEnd}
                isActive={card.id === cardDraggedData?.id}
                onAddCard={() => handleAddFromGrid(card)}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="drag-preview" ref={previewRef}>
        {cardDraggedData ? (
          <div className="card-draggable">
            <strong>{cardDraggedData.name}</strong>
          </div>
        ) : null}
      </div>
    </div>
  );
};
