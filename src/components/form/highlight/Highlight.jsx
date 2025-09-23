import React from 'react';

export const Highlight = ({ query = '', children = '' }) => {
  const getHighlightedText = (text, highlight) => {
    if (!highlight) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={index} className="text-weight-bold">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return <span className={'text-truncate'}>{getHighlightedText(children, query)}</span>;
};
