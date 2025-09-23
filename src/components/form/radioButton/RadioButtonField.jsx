import React from 'react';

export const RadioButtonField = ({ label, name, id, onChange, value, checked }) => {
  return (
    <div className="un-container-radio-button-field">
      <label htmlFor={id} className="label-radio">
        <input
          value={value}
          checked={checked}
          className="input-radio"
          type="radio"
          name={name}
          id={id}
          onChange={onChange}
        />
        {label}
      </label>
    </div>
  );
};
