// DocxToPdf.js
import React, { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";

import barra_lateral from "./assets/images/barra-lateral.png";
import coop from "./assets/images/coop.png";
import ans from "./assets/images/ans.png";
import logo from "./assets/images/logo.png";
import assOtto from "./assets/images/assOtto.jpg";
import assJorge from "./assets/images/assJorge.jpg";
import endereco from "./assets/images/endereco.png";

import "./to.scss";

const capitalizeMonth = (dateString) => {
  const date = new Date(dateString);
  const month = date.toLocaleString("default", { month: "long" });
  const capitalizedMonth = month.charAt(0).toUpperCase() + month.slice(1);
  return capitalizedMonth;
};

export const parseToCurrency = (value) => {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};
export default function DocxToPdf() {
  const ref = useRef(null);

  const handlePrint = useReactToPrint({
    content: () => ref.current,
    documentTitle: "Demonstrativo Financeiro da Associada.pdf",
    pageStyle: `
        @page { size: A4;}
        @media print {
          body { -webkit-print-color-adjust: exact; }
          @page {
            size: A4;
            margin-top: 13px;
            margin-bottom: 0;
            margin-left: 30px;
          }
          
        }
      `,
  });

  const currentDate = new Date();
  const day = currentDate.getDate();
  const month = capitalizeMonth(currentDate);
  const year = currentDate.getFullYear();

  const formattedDate = `${day} de ${month} de ${year}`;

  return (
    <div className="container h-screen d-flex flex-column gap-4">
      <button onClick={handlePrint}>Imprimir</button>
      <div className="d-flex font-unimed-sans position-relative" ref={ref}>
        <div style={{ maxHeight: 1573, width: 73, overflow: "hidden" }}>
          <img src={barra_lateral} className="h-100" alt="" />
        </div>

        <div
          className="w-100 d-flex flex-column "
          style={{ marginTop: 65, marginLeft: 63 }}
        >
          <div className="d-flex justify-content-between w-100">
            <div className="" style={{ marginLeft: 20, height: 90 }}>
              <img src={endereco} className="h-100" />
            </div>
            <div style={{ height: 70 }}>
              <img src={logo} className="h-100" />
            </div>
          </div>
          <div className="text-18">
            <p>
              São Paulo,&nbsp;
              <b className="">{formattedDate}</b>
            </p>
            <p className="text-center title">
              <b>Demonstrativo Financeiro da Associada</b>
            </p>
            <br />
            <p>
              À
              <br />
              <b>{reportItem.nomeUnimed}</b>
              <br />
              CNPJ: <b>{reportItem.cnpjUnimed}</b>
            </p>
            <p>Prezado(a) Presidente,</p>
            <p>Declaramos para os devidos fins que:</p>
            <ol className="ml-3">
              <li>
                O valor do Capital Social Integralizado da Unimed CNU, em{" "}
                {capitalizeMonth(
                  `${reportItem.anoReferencia}/${reportItem.mesReferencia}/01`
                )}
                , é de{" "}
                {parseToCurrency(reportItem.capitalSocialIntegralizadoCNU)}
                {};
              </li>
              <li>
                O valor do investimento da Associada na Unimed CNU, no mesmo
                período, é de:
              </li>
            </ol>
            <div>
              <table border={2} className="table-report">
                <tr>
                  <td className="td-green">SÓCIA</td>
                  <td className="td-green">{reportItem.nomeUnimed}</td>
                </tr>
                <tr>
                  <td className="td-green">CNPJ</td>
                  <td className="td-green">{reportItem.cnpjUnimed}</td>
                </tr>
                <tr>
                  <td className="td-green">POSIÇÃO INICIAL</td>
                  <td className="td-green">
                    {reportItem.capitalSocialPosicaoFinal}
                  </td>
                </tr>
                <tr>
                  <td>APORTES ACUMULADOS</td>
                  <td>{reportItem.aportesTotal}</td>
                </tr>
                <tr>
                  <td>DEVOLUÇÕES</td>
                  <td>{reportItem.aportesDevolucao}</td>
                </tr>
                <tr>
                  <td className="td-green">CAPITAL SOCIAL INTEGRALIZADO</td>
                  <td className="td-green">
                    {reportItem.capitalSocialIntegralizadoCNU}
                  </td>
                </tr>
                <tr>
                  <td className="td-green">PERCENTUAL</td>
                  <td className="td-green">
                    {reportItem.capitalSocialPercentualFinalCotas}
                  </td>
                </tr>
                <tr>
                  <td>FCNRPLA*</td>
                  <td>{reportItem.totalFCNRPLA}</td>
                </tr>
                <tr>
                  <td>RATEIO DE PERDAS 2024 ACUMULADO**</td>
                  <td>{reportItem.totalRateioPrejuizos}</td>
                </tr>
                <tr>
                  <td>REPASSE VARIÁVEL</td>
                  <td>{reportItem.totalRepasseVariavel}</td>
                </tr>
              </table>
              <div
                className="mt-2 d-flex flex-column gap-1"
                style={{ width: 750 }}
              >
                <span>
                  * O Fundo Cooperativo deixou de ser retido em 12/2024.
                </span>
                <span>
                  ** O rateio de perdas para as singulares deve ser lançado como
                  despesa, uma vez que não está relacionado ao aumento de
                  capital da Unimed CNU (aporte) e sim, ao rateio das perdas do
                  exercício de 2024, não absorvidas em sua totalidade pelas
                  reservas de capital.
                </span>
              </div>
              <br />
              <p>Saudações Cooperativistas,</p>

              <div className="d-flex w-100 flex-column">
                <div className="d-flex mb-2 align-items-center">
                  <div className="w-100">
                    <img src={assOtto} alt="" style={{ width: 300 }} />
                  </div>
                  <div className="w-100" style={{ marginLeft: -250 }}>
                    <img src={assJorge} style={{ width: 150 }} />
                  </div>
                </div>
                <div className="d-flex w-100">
                  <div className="d-flex flex-column w-100">
                    <span className="fw-700">Otto Cezar Barbosa Junior</span>
                    <span>Diretor Financeiro e Administrativo</span>
                  </div>
                  <div
                    className="d-flex flex-column w-100"
                    style={{ marginLeft: -250 }}
                  >
                    <span className="fw-700">Jorge Oliveira</span>
                    <span style={{ width: 380 }}>
                      Diretor Executivo de Clientes e Relações Institucionais
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="position-absolute"
          style={{ bottom: 50, left: 140, right: 0 }}
        >
          <div className="position-relative d-flex w-100 justify-content-between">
            <div style={{ height: 40 }}>
              <img src={coop} alt="" />
            </div>
            <div className="mt-2" style={{ height: 40 }}>
              <img src={ans} alt="" className="w-100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const reportItem = {
  anoReferencia: 2025,
  aportesDevolucao: 0,
  aportesTotal: 270912.602666667,
  capitalSocialIntegralizado: 763702.349520432,
  capitalSocialIntegralizadoCNU: 763702.349520432,
  capitalSocialPercentualFinalCotas: 0.00122485256705161,
  capitalSocialPosicaoFinal: 492789.746853766,
  capitalSocialPosicaoFinalCotas: 7637.02349520432,
  cnpjUnimed: "2812468000106",
  dataAtualizacao: "2025-09-18T21:00:44Z",
  idCategoriaUnimed: 59485,
  mesReferencia: 9,
  nomeUnimed: "CENTRAL NACIONAL UNIMED CENTRAL NACIONAL UNIMED",
  totalFCNRPLA: 463652.89,
  totalRateioPrejuizos: 54387.82,
  totalRepasseVariavel: 0,
};
