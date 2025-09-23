import React, { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import "./drag.scss";

const initialList = Array.from({ length: 6 }).map((_, i) => ({
  id: `card-${i + 1}`,
  content: `Card ${i + 1}`,
}));

function SortableItem({ id, content, onClick }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card ${!content ? "empty" : ""}`}
      {...attributes}
      {...(content ? listeners : {})}
      onClick={() => content && onClick(id)}
    >
      {content || "Vazio"}
    </div>
  );
}

export default function DragDropGrid() {
  const [list, setList] = useState(initialList);
  const [grid, setGrid] = useState(Array.from({ length: 12 }).map(() => null));

  const sensors = useSensors(useSensor(PointerSensor));

  const allIds = [
    ...list.map((c) => c.id),
    ...grid.map((c, idx) => c?.id || `empty-${idx}`),
  ];

  const findItemById = (id) =>
    list.find((c) => c.id === id) || grid.find((c) => c?.id === id) || null;

  const onDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const activeInList = list.some((c) => c.id === activeId);
    const overInList = list.some((c) => c.id === overId);
    const activeInGrid = grid.some((c) => c?.id === activeId);
    const overInGrid = grid.some((c) => c?.id === overId);

    const overEmptyIndex = overId.startsWith("empty-")
      ? Number(overId.split("-")[1])
      : -1;

    // LIST → LIST
    if (activeInList && overInList) {
      const oldIndex = list.findIndex((c) => c.id === activeId);
      const newIndex = list.findIndex((c) => c.id === overId);
      setList((items) => arrayMove(items, oldIndex, newIndex));
      return;
    }

    // GRID → GRID (troca)
    if (activeInGrid && overInGrid) {
      const oldIndex = grid.findIndex((c) => c?.id === activeId);
      const newIndex = grid.findIndex((c) => c?.id === overId);
      setGrid((items) => arrayMove(items, oldIndex, newIndex));
      return;
    }

    // LIST → GRID
    if (activeInList && (overInGrid || overEmptyIndex >= 0)) {
      const fromIndex = list.findIndex((c) => c.id === activeId);
      const moved = list[fromIndex];
      const newList = [...list];
      newList.splice(fromIndex, 1);

      const newGrid = [...grid];
      if (overEmptyIndex >= 0) {
        newGrid[overEmptyIndex] = moved;
      } else {
        const toIndex = grid.findIndex((c) => c?.id === overId);
        newGrid[toIndex] = moved;
      }

      setList(newList);
      setGrid(newGrid);
      return;
    }

    // GRID → LIST
    if (activeInGrid && overInList) {
      const fromIndex = grid.findIndex((c) => c?.id === activeId);
      const moved = grid[fromIndex];
      const newGrid = [...grid];
      newGrid[fromIndex] = null;

      const toIndex = list.findIndex((c) => c.id === overId);
      const newList = [...list];
      newList.splice(toIndex, 0, moved);

      setGrid(newGrid);
      setList(newList);
      return;
    }
  };

  const handleSelectInGrid = (id) => {
    const idx = grid.findIndex((c) => c?.id === id);
    if (idx >= 0 && grid[idx]) {
      const newGrid = [...grid];
      newGrid[idx] = { ...grid[idx], content: grid[idx].content + " ⭐" };
      setGrid(newGrid);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
    >
      {/* Lista */}
      <SortableContext
        items={list.map((c) => c.id)}
        strategy={rectSortingStrategy}
      >
        <div className="list">
          {list.map((card) => (
            <SortableItem key={card.id} id={card.id} content={card.content} />
          ))}
        </div>
      </SortableContext>

      {/* Grid */}
      <SortableContext
        items={grid.map((c, i) => c?.id || `empty-${i}`)}
        strategy={rectSortingStrategy}
      >
        <div className="grid">
          {grid.map((card, idx) => (
            <SortableItem
              key={card?.id || `empty-${idx}`}
              id={card?.id || `empty-${idx}`}
              content={card?.content || null}
              onClick={handleSelectInGrid}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
