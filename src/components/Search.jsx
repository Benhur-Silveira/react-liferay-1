/* eslint-disable react/prop-types */
import React, { Fragment, useEffect, useRef, useState } from "react";

export const SearchField = ({
  loading,
  label,
  children,
  value,
  results = [],
  noResults = false,
  onChange,
  reference,
  ...rest
}) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  const handleClickOutside = (event) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setShow(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (results.length) {
      setShow(true);
    }
  }, [results]);

  const handleCloseOnSelect = () => {
    setShow(false);
  };

  return (
    <div
      ref={ref}
      className="un-container-search-field w-100 position-relative"
    >
      {label && <label htmlFor="">{label}</label>}
      <div
        className="container-input-search w-100 justify-content-between"
        data-loading={loading}
      >
        <div className={"d-flex align-items-center gap-2 w-100"}>
          <span className="material-symbols-outlined">search</span>
          <input
            ref={reference}
            aria-label="Busca de serviços para acesso rápido"
            type="text"
            className="un-input-search d-flex w-100"
            value={value}
            onFocus={() => setShow(true)}
            onPaste={(e) => {
              e.preventDefault();
              onChange({ target: { value: e.clipboardData.getData("text") } });
            }}
            onChange={onChange}
            {...rest}
          />
        </div>
        <div className={`search-loading ${!loading ? "d-none" : ""}`} />
      </div>
      {!noResults && (
        <div className="results w-100">
          {show &&
            results.map((el, index) => {
              return (
                <Fragment key={index}>
                  <div className="divider" />
                  <div
                    className="conatiner-result-item"
                    onClick={handleCloseOnSelect}
                  >
                    {typeof children === "function" ? children(el) : children}
                  </div>
                </Fragment>
              );
            })}
        </div>
      )}
    </div>
  );
};
