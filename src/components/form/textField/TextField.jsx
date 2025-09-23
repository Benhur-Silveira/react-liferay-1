import React from 'react';

export const TextField = ({
  label,
  value,
  name,
  required,
  disabled,
  type = 'text',
  onChange,
  onClearError,
  error,
  placeholder = '',
  className,
  ...props
}) => {
  const formatCurrency = value => {
    const regex = /[^\d.]+|(?<=\..*)\./g;

    let parseValue = isNaN(value) ? value.replace(regex, '') : value;

    let formattedValue = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

    return formattedValue.format(+parseValue);
  };

  const valueFormated =
    type === 'currency' ? formatCurrency(value) : type === 'number' ? value.replaceAll(/\D/g, '') : value;

  return (
    <div className="un-container-text-field d-flex flex-column gap-2 w-100" data-error={!!error}>
      {label && (
        <label htmlFor={name} className="label-text m-0">
          {label} {required && <span>*</span>}
        </label>
      )}
      <div className="w-100 d-flex align-items-center gap-1">
        <input
          disabled={disabled}
          className="input-text bg-white align-items-center d-flex gap-4 py-2 px-3 w-100"
          type={'text'}
          id={name}
          name={name}
          value={valueFormated}
          onChange={onChange}
          onFocus={onClearError}
          placeholder={placeholder}
          {...props}
        />
      </div>
      {error && <span className="error-container filled">{error}</span>}
    </div>
  );
};
