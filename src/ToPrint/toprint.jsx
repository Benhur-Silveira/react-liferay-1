import React, { useRef } from "react";
import "./toprint.scss";
import { useReactToPrint } from "react-to-print";

export const Toprint = () => {
  const ref = useRef(null);

  const handlePrint = useReactToPrint({
    content: () => ref.current,
    documentTitle: "Solicitação de 2ª via de cartão",
    pageStyle: `
      @page { size: A4; margin: 48px; width: 210mm;}
      @media print {
        body { -webkit-print-color-adjust: exact; }
        
      }
    `,
  });

  return (
    <div>
      <h1>Toprint</h1>
      <button onClick={handlePrint}>Imprimir</button>

      <div className="container d-none">
        <div
          className="toprint-container d-flex flex-column gap-6 print-content"
          ref={ref}
        >
          <span className="title">Solicitação de 2ª via de cartão</span>
          <div className="d-flex flex-column gap-5">
            <span className="subtitle">Dados da solicitação</span>
            <div className="container-info">
              <div className="d-flex flex-column gap-2 container-field">
                <div className="d-flex gap-1 align-items-center">
                  <span className="field-label">Protocolo:</span>
                  <span className="field-value green-text">1234567890</span>
                </div>
                <div className="d-flex gap-1 align-items-center">
                  <span className="field-label">Data da solicitação:</span>
                  <span className="field-value">21/04/2024</span>
                </div>
                <div className="d-flex gap-1 align-items-center">
                  <span className="field-label">Beneficiário(a):</span>
                  <span className="field-value">Lídia Maria Dias Scheffer</span>
                </div>
                <div className="d-flex gap-1 align-items-center">
                  <span className="field-label">Número do cartão:</span>
                  <span className="field-value">08650000353919019</span>
                </div>
              </div>
              <div>
                <div className="tag">
                  <span className="material-symbols-outlined">cancel</span>
                  <span>Recusado</span>
                </div>
              </div>
            </div>

            <div className="container-info-reason d-flex flex-column gap-6 my-3">
              <div className="d-flex flex-column">
                <span className="field-label">Motivo da solicitação</span>
                <span className="field-value">
                  Não recebimento da via anterior
                </span>
              </div>
              <div className="d-flex flex-column">
                <span className="field-label">Data da análise</span>
                <span className="field-value">22/04/2024</span>
              </div>
              <div className="d-flex flex-column">
                <span className="field-label">Previsão de recebimento</span>
                <span className="field-value">-</span>
              </div>
              <div className="d-flex flex-column">
                <span className="field-label">Observação</span>
                <span className="field-value">
                  Última emissão a menos de 2 dias
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
