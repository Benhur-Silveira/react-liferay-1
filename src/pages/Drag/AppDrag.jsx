// src/App.js

import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import "../skeleton.scss";

const listaServicos = Array.from({ length: 10 }, (_, index) => ({
  id: `card-${index + 1}`,
  name: `Serviço ${index + 1}`,
  description: `Descrição do serviço ${index + 1}`,
}));

const App = () => {
  const [cards, setCards] = useState(listaServicos);
  const [grid, setGrid] = useState(Array(12).fill(null));

  // Função para reordenar array
  const reorder = (list, startIndex, endIndex) => {
    const result = [...list];
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    // Sidebar → Grid
    if (
      source.droppableId === "sidebar" &&
      destination.droppableId === "grid"
    ) {
      const draggedCard = cards[source.index];
      if (!draggedCard || grid[destination.index]) return;

      // Remove do sidebar
      const newSidebar = [...cards];
      newSidebar.splice(source.index, 1);

      // Adiciona no grid
      const newGrid = [...grid];
      newGrid[destination.index] = draggedCard;

      setCards(newSidebar);
      setGrid(newGrid);
    }

    // Grid → Sidebar
    else if (
      source.droppableId === "grid" &&
      destination.droppableId === "sidebar"
    ) {
      const draggedCard = grid[source.index];
      if (!draggedCard) return;

      // Remove do grid
      const newGrid = [...grid];
      newGrid[source.index] = null;

      // Adiciona no sidebar (ordenado por id)
      const newSidebar = [...cards, draggedCard].sort((a, b) => {
        const idA = parseInt(a.id.split("-")[1], 10);
        const idB = parseInt(b.id.split("-")[1], 10);
        return idA - idB;
      });

      setCards(newSidebar);
      setGrid(newGrid);
    }

    // Reordenar grid
    else if (
      source.droppableId === "grid" &&
      destination.droppableId === "grid"
    ) {
      if (source.index === destination.index) return;
      const newGrid = [...grid];
      const [removed] = newGrid.splice(source.index, 1);
      newGrid.splice(destination.index, 0, removed);
      setGrid(newGrid);
    }

    // Reordenar sidebar
    else if (
      source.droppableId === "sidebar" &&
      destination.droppableId === "sidebar"
    ) {
      setCards(reorder(cards, source.index, destination.index));
    }
  };

  const handleRemoveFromGrid = (index) => {
    const removedCard = grid[index];
    if (!removedCard) return;

    const newGrid = [...grid];
    newGrid[index] = null;

    const newSidebar = [...cards, removedCard].sort((a, b) => {
      const idA = parseInt(a.id.split("-")[1], 10);
      const idB = parseInt(b.id.split("-")[1], 10);
      return idA - idB;
    });

    setCards(newSidebar);
    setGrid(newGrid);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="container mt-5 d-flex gap-4">
        {/* Grid */}
        <Droppable
          droppableId="grid"
          direction="horizontal"
          renderClone={(provided, snapshot, rubric) => {
            const card = grid[rubric.source.index];
            if (!card) return null;
            return (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
                className="card-draggable"
              >
                {card.name}
              </div>
            );
          }}
        >
          {(provided) => (
            <div
              className="grid-containers"
              ref={provided.innerRef}
              {...provided.droppableProps}
              role="grid"
            >
              {grid.map((card, index) => (
                <Draggable
                  key={card ? card.id : `empty-${index}`}
                  draggableId={card ? card.id : `empty-${index}`}
                  index={index}
                  isDragDisabled={!card}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...(card ? provided.dragHandleProps : {})}
                      className={`position-relative ${
                        card ? "card-draggable" : "card-droppable"
                      }`}
                    >
                      {card ? card.name : "Arraste um serviço aqui"}
                      {card && (
                        <span
                          className="material-symbols-outlined position-absolute text-red"
                          style={{ top: 5, right: 5, cursor: "pointer" }}
                          onClick={() => handleRemoveFromGrid(index)}
                        >
                          delete
                        </span>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>

        {/* Sidebar */}
        <Droppable droppableId="sidebar">
          {(provided) => (
            <div
              className="siderbar-container"
              ref={provided.innerRef}
              {...provided.droppableProps}
              role="list"
            >
              {cards.map((card, index) => (
                <Draggable key={card.id} draggableId={card.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`card-draggable ${
                        snapshot.isDragging ? "dragging" : ""
                      }`}
                    >
                      {card.name}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </DragDropContext>
  );
};

export default App;
