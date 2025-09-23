import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import "./tooltip.scss";

export const Tooltip = ({ children, text, position = "top" }) => {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (visible && wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      setCoords(rect);
    }
  }, [visible]);

  const tooltip =
    visible && coords ? (
      <div
        className={`tooltip-box tooltip-${position}`}
        style={{
          top:
            position === "top"
              ? coords.top - 8
              : position === "bottom"
              ? coords.bottom + 8
              : coords.top + coords.height / 2,
          left:
            position === "left"
              ? coords.left - 8
              : position === "right"
              ? coords.right + 8
              : coords.left + coords.width / 2,
        }}
      >
        {text}
        <span className="tooltip-arrow" />
      </div>
    ) : null;

  return (
    <div
      ref={wrapperRef}
      className="tooltip-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {createPortal(tooltip, document.body)}
    </div>
  );
};
