/* eslint-disable react/prop-types */
import "./page404.scss";
import { useRef, useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

const TAMANHO_CARD = 360;
const ESPACAMENTO = 16;
const TAMANHO_TOTAL = TAMANHO_CARD + ESPACAMENTO;

export const AppPreferencias = () => {
  const refCarrousel = useRef(null);
  const [dotActive, setDotActive] = useState(0);

  const isTablet = useMediaQuery("(max-width: 972.99px)");
  const isDesktop = useMediaQuery("(max-width: 1280px)");

  const TOTAL_CARDS = isTablet ? 1 : isDesktop ? 2 : 3;

  const handlePrev = () => {
    refCarrousel.current.scrollLeft -= TAMANHO_TOTAL * TOTAL_CARDS;
    setDotActive(Math.max(0, dotActive - 1));
  };

  const handleNext = () => {
    refCarrousel.current.scrollLeft += TAMANHO_TOTAL * TOTAL_CARDS;
    setDotActive(Math.min(totalDots - 1, dotActive + 1));
  };

  const handleDotClick = (index) => {
    refCarrousel.current.scrollLeft = index * TOTAL_CARDS * TAMANHO_TOTAL;
    setDotActive(index);
  };

  const totalDots = Math.ceil(mockData.length / TOTAL_CARDS);

  return (
    <div className="container mt-5">
      <div className="container-rede-referencia">
        <div className="container-title d-flex justify-content-between align-items-center w-100">
          <span className="text-title-carrousel">Rede Referência</span>

          <span>Ver todos</span>
        </div>
        <div className="d-flex align-items-center  content-rede-referencia w-100">
          <button className="btn-actions d-flex prev" onClick={handlePrev}>
            <span className="material-symbols-outlined ml-1">
              arrow_back_ios
            </span>
          </button>
          <div
            className="container-carrousel d-flex gap-4 flex-grow-1"
            ref={refCarrousel}
          >
            {mockData.map((item, index) => {
              return <CardItem key={item.codigo} item={item} index={index} />;
            })}
          </div>
          <button className="btn-actions d-flex" onClick={handleNext}>
            <span className="material-symbols-outlined">arrow_forward_ios</span>
          </button>
        </div>
        <div className="container-dots">
          {Array.from({ length: totalDots }, (_, index) => {
            return (
              <span
                key={index}
                className={`dot ${index === dotActive ? "active" : ""}`}
                onClick={() => {
                  handleDotClick(index);
                }}
              ></span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const CardItem = ({ item, index }) => {
  const formataEndereco = (endereco) => {
    return `${endereco.logradouro}, ${endereco.numero}, ${endereco.bairro}, ${endereco.cidade}, ${endereco.uf}`;
  };

  const formataTelefone = (telefone) => {
    return `${telefone.ddd} ${telefone.numero}`;
  };

  const whatsapp = item.endereco.contatos.filter(
    (contato) => contato.indWhatsapp
  );
  const telefone = item.endereco.contatos.filter(
    (contato) => !contato.indWhatsapp
  );
  return (
    <div
      data-index={index}
      id={item.codigo}
      className="card-carrousel gap-4 d-flex flex-column"
      key={item.codigo}
    >
      <span className="nome-card-carrousel">{item.nome}</span>
      <div className="d-flex flex-column gap-2">
        <div className="d-flex gap-1">
          <span className="material-symbols-outlined endereco-card-icon">
            location_on
          </span>
          <span className="endereco-card">
            {formataEndereco(item.endereco)}
          </span>
        </div>
        <div className="d-flex">
          <span className="material-symbols-outlined card-telefones-icon">
            phone
          </span>
          {Boolean(telefone.length) &&
            telefone.map((tel, index) => (
              <span
                className="card-telefones"
                data-dot={telefone.length > 1 && index < telefone.length - 1}
                key={tel.numero}
              >
                {formataTelefone(tel)}
              </span>
            ))}
        </div>
        {Boolean(whatsapp.length) && (
          <div className="d-flex">
            <WhatsappIcon />
            {whatsapp.map((tel) => (
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={`https://api.whatsapp.com/send?phone=${tel.ddd}${tel.numero}`}
                className="card-whatsapp"
                key={tel.numero}
              >
                {formataTelefone(tel)}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const WhatsappIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M10.0101 1.66699C5.42176 1.66699 1.68656 5.39897 1.6849 9.9873C1.68406 11.454 2.06822 12.8858 2.79655 14.1475L1.66699 18.3337L6.02734 17.3034C7.24318 17.9667 8.61188 18.3149 10.0052 18.3158H10.0085C14.596 18.3158 18.3295 14.5829 18.332 9.99544C18.3337 7.77128 17.4688 5.6801 15.8971 4.10677C14.3255 2.53427 12.2368 1.66783 10.0101 1.66699ZM10.0085 3.33366C11.7885 3.33449 13.4613 4.02849 14.7188 5.28516C15.9763 6.54349 16.667 8.21548 16.6654 9.99382C16.6637 13.6638 13.6785 16.6491 10.0068 16.6491C8.896 16.6483 7.79566 16.3693 6.8265 15.8402L6.26497 15.5342L5.64486 15.6807L4.00423 16.068L4.40462 14.5804L4.58529 13.9131L4.24023 13.3141C3.65857 12.3075 3.35073 11.1565 3.35156 9.9873C3.35323 6.31897 6.3393 3.33366 10.0085 3.33366ZM7.06413 6.14616C6.92496 6.14616 6.69995 6.19824 6.50911 6.40658C6.31828 6.61408 5.77995 7.11664 5.77995 8.13997C5.77995 9.16331 6.52539 10.1525 6.62956 10.2917C6.73289 10.43 8.06845 12.5964 10.1826 13.4297C11.9393 14.1222 12.2961 13.9855 12.6777 13.9505C13.0594 13.9164 13.909 13.4484 14.0824 12.9626C14.2557 12.4767 14.2561 12.0588 14.2044 11.973C14.1528 11.8863 14.014 11.8346 13.8057 11.7305C13.5982 11.6263 12.5756 11.1242 12.3848 11.055C12.1939 10.9858 12.0543 10.9508 11.916 11.1592C11.7777 11.3675 11.3801 11.8346 11.2585 11.973C11.1368 12.1121 11.016 12.1309 10.8076 12.0267C10.5993 11.9217 9.92944 11.7015 9.13444 10.9932C8.51611 10.4423 8.09888 9.7627 7.97721 9.55436C7.85638 9.34686 7.96582 9.23289 8.06999 9.12956C8.16332 9.03622 8.27669 8.88664 8.38086 8.76497C8.48419 8.64331 8.52003 8.55663 8.58919 8.41829C8.65836 8.27996 8.62296 8.15788 8.57129 8.05371C8.51962 7.94954 8.11501 6.92241 7.93001 6.51074C7.77418 6.16491 7.6096 6.15687 7.46126 6.15104C7.34043 6.14604 7.20246 6.14616 7.06413 6.14616Z"
        fill="#808080"
      />
    </svg>
  );
};

const mockData1 = [
  {
    codigo: "100940086",
    cnpj: "49052533000106",
    crm: null,
    nome: "HOSPITAL STELLA MARIS",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "RUA MARIA CANDIDA PEREIRA",
      complemento: "",
      numero: "568",
      bairro: "VILA SAO JOAO",
      codigoCidade: "9183",
      cep: "7041020",
      latitude: -23.4786665,
      longitude: -46.5515213,
      codigoEndereco: "0",
      distancia: 12426.7006714189,
      cidade: "GUARULHOS",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "24238500",
          tipo: 1,
          indWhatsapp: false,
        },
        {
          ddd: "11",
          numero: "24238500",
          tipo: 1,
          indWhatsapp: false,
        },
        {
          ddd: "11",
          numero: "24238500",
          tipo: 1,
          indWhatsapp: true,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "CONSULTA EM RADIOLOGIA INTERVENCIONISTA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO ATENDIMENTO GERAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
    ],
    qualificacoes: [
      {
        codQualificacao: "notivisa",
        nomeQualificacao: "Comunicação de eventos adversos",
        codigo: "6",
      },
      {
        codQualificacao: "qualiss",
        nomeQualificacao: "Qualidade monitorada",
        codigo: "10",
      },
    ],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedguarulhos.com.br",
    codTipoItem: 3,
    cdUnimed: 284,
    dsUnimed: "UNIMED GUARULHOS",
    razaoSocial: "CONGREGACAO DAS FILHAS DE N SENHORA STELA MARIS",
    diretorTecnico: "ALAOR GARCIA FERREIRA JUNIOR",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: "GRUPO.COMERCIAL@HSMGUARULHOS.COM.BR",
    indIndisponibilidade: false,
  },
];

const mockData = [
  {
    codigo: "100940086",
    cnpj: "49052533000106",
    crm: null,
    nome: "HOSPITAL STELLA MARIS",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "RUA MARIA CANDIDA PEREIRA",
      complemento: "",
      numero: "568",
      bairro: "VILA SAO JOAO",
      codigoCidade: "9183",
      cep: "7041020",
      latitude: -23.4786665,
      longitude: -46.5515213,
      codigoEndereco: "0",
      distancia: 12426.7006714189,
      cidade: "GUARULHOS",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "24238500",
          tipo: 1,
          indWhatsapp: false,
        },
        {
          ddd: "11",
          numero: "24238500",
          tipo: 1,
          indWhatsapp: false,
        },
        {
          ddd: "11",
          numero: "24238500",
          tipo: 1,
          indWhatsapp: true,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "CONSULTA EM RADIOLOGIA INTERVENCIONISTA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO ATENDIMENTO GERAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
    ],
    qualificacoes: [
      {
        codQualificacao: "notivisa",
        nomeQualificacao: "Comunicação de eventos adversos",
        codigo: "6",
      },
      {
        codQualificacao: "qualiss",
        nomeQualificacao: "Qualidade monitorada",
        codigo: "10",
      },
    ],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedguarulhos.com.br",
    codTipoItem: 3,
    cdUnimed: 284,
    dsUnimed: "UNIMED GUARULHOS",
    razaoSocial: "CONGREGACAO DAS FILHAS DE N SENHORA STELA MARIS",
    diretorTecnico: "ALAOR GARCIA FERREIRA JUNIOR",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: "GRUPO.COMERCIAL@HSMGUARULHOS.COM.BR",
    indIndisponibilidade: false,
  },
  {
    codigo: "100940141",
    cnpj: "74466137000687",
    crm: null,
    nome: "HOSPITAL UNIMED GUARULHOS UNIDADE I",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "RUA TABAJARA",
      complemento: "",
      numero: "566",
      bairro: "VILA SAO JORGE",
      codigoCidade: "9183",
      cep: "7111120",
      latitude: -23.4629033,
      longitude: -46.5203567,
      codigoEndereco: "0",
      distancia: 15966.6223419678,
      cidade: "GUARULHOS",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "24642000",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO ATENDIMENTO GERAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO ATENDIMENTO OBSTÉTRICO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO ATENDIMENTO ORTOPÉDICO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "SERVIÇO DE MATERNIDADE",
        subespecialidade: false,
      },
    ],
    qualificacoes: [
      {
        codQualificacao: "notivisa",
        nomeQualificacao: "Comunicação de eventos adversos",
        codigo: "6",
      },
    ],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedguarulhos.com.br",
    codTipoItem: 3,
    cdUnimed: 284,
    dsUnimed: "UNIMED GUARULHOS",
    razaoSocial: "UNIMED DE GUARULHOS COOPERATIVA DE TRABALHO MEDICO",
    diretorTecnico: "JAIRO DE MORAES GIANOTO II",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: "SAC@OITOEDEZEMBRO.COM.BR",
    indIndisponibilidade: false,
  },
  {
    codigo: "100979066",
    cnpj: "22721041000100",
    crm: null,
    nome: "HOSPITAL SAO VICENTE",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "RUA TIRADENTES 1 ATE 99999",
      complemento: "",
      numero: "55",
      bairro: "CENTRO",
      codigoCidade: "749",
      cep: "45200273",
      latitude: -23.7123874,
      longitude: -46.5443563,
      codigoEndereco: "0",
      distancia: 19955.4543682263,
      cidade: "JEQUIÉ",
      uf: "BA",
      contatos: [
        {
          ddd: "73",
          numero: "988365484",
          tipo: 1,
          indWhatsapp: false,
        },
        {
          ddd: "11",
          numero: "24238500",
          tipo: 1,
          indWhatsapp: false,
        },
        {
          ddd: "11",
          numero: "24238500",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "ANÁLISES CLÍNICAS DIVERSAS",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "COLONOSCOPIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "COLPOSCOPIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM CARDIOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM CIRURGIA DO APARELHO DIGESTIVO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM CIRURGIA GERAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM CLÍNICA MÉDICA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM COLOPROCTOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM GASTROENTEROLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM GINECOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM ORTOPEDIA E TRAUMATOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM PEDIATRIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM UROLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA ESPECIALIZADA NEFROLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "ELETROCARDIOGRAMA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "ENDOSCOPIA DIGESTIVA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "INTERNAÇÃO CIRÚRGICA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "RAIO-X",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "TOMOGRAFIA COMPUTADORIZADA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "ULTRASSONOGRAFIA",
        subespecialidade: false,
      },
    ],
    qualificacoes: [],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: null,
    codTipoItem: 3,
    cdUnimed: 163,
    dsUnimed: "UNIMED DO SUDOESTE",
    razaoSocial: "UNIAO COMUNITARIA DOS MEDICOS DA BAHIA - UCMB",
    diretorTecnico: "GENESIO JOSE ARAGAO DE ALMEIDA",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: "Internacoes-Acompanhamento Clinico",
    endEmail: null,
    indIndisponibilidade: false,
  },
  {
    codigo: "100966244",
    cnpj: "338763001461",
    crm: null,
    nome: "HOSPITAL PREVINA",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "RUA GENERAL VICENTE DE PAULA COUTINHO",
      complemento: "",
      numero: "000052",
      bairro: "VILA VERA CRUZ",
      codigoCidade: "9146",
      cep: "7803050",
      latitude: -23.3303312,
      longitude: -46.7279771,
      codigoEndereco: "0",
      distancia: 26671.1870142919,
      cidade: "FRANCO DA ROCHA",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "39732000",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "INTERNAÇÃO CIRÚRGICA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO-SOCORRO PEDIÁTRICO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "SERVIÇO DE MATERNIDADE",
        subespecialidade: false,
      },
    ],
    qualificacoes: [],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedjundiai.com.br",
    codTipoItem: 3,
    cdUnimed: 127,
    dsUnimed: "UNIMED JUNDIAÍ",
    razaoSocial: "PLENA SAUDE S.A - FRANCO DA ROCHA",
    diretorTecnico: "CESAR JAIME PEREIRA",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: "franco.recepcao@plenasaude.com.br",
    indIndisponibilidade: false,
  },
  {
    codigo: "100940090",
    cnpj: "51722957015457",
    crm: null,
    nome: "HOSPITAL IPIRANGA ARUJA",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "RUA MELVIN JONES",
      complemento: "",
      numero: "100",
      bairro: "CENTRO",
      codigoCidade: "8924",
      cep: "7401305",
      latitude: -23.3932097,
      longitude: -46.3225218,
      codigoEndereco: "0",
      distancia: 37086.0998611894,
      cidade: "ARUJÁ",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "46527500",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "CONSULTA EM CLÍNICA MÉDICA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO ATENDIMENTO GERAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO-SOCORRO PEDIÁTRICO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "SERVIÇO DE MATERNIDADE",
        subespecialidade: false,
      },
    ],
    qualificacoes: [
      {
        codQualificacao: "notivisa",
        nomeQualificacao: "Comunicação de eventos adversos",
        codigo: "6",
      },
      {
        codQualificacao: "qualiss",
        nomeQualificacao: "Qualidade monitorada",
        codigo: "10",
      },
    ],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedguarulhos.com.br",
    codTipoItem: 3,
    cdUnimed: 284,
    dsUnimed: "UNIMED GUARULHOS",
    razaoSocial: "AMICO SAUDE LTDA",
    diretorTecnico: "GUILHERME CAPELLI KUUSBERG",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: null,
    indIndisponibilidade: false,
  },
  {
    codigo: "100683304",
    cnpj: "68253731000425",
    crm: null,
    nome: "HOSPITAL ANA COSTA SA - CUBATAO",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "NOVE DE ABRIL",
      complemento: "",
      numero: "1601",
      bairro: "CENTRO",
      codigoCidade: "9088",
      cep: "11510000",
      latitude: -23.8799924,
      longitude: -46.4215112,
      codigoEndereco: "0",
      distancia: 42384.9599703148,
      cidade: "CUBATÃO",
      uf: "SP",
      contatos: [
        {
          ddd: "13",
          numero: "33613435",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
    ],
    qualificacoes: [],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedsantos.com.br",
    codTipoItem: 3,
    cdUnimed: 1,
    dsUnimed: "UNIMED SANTOS",
    razaoSocial: "HOSPITAL ANA COSTA SA  CUBATAO",
    diretorTecnico: "JOSE LUIZ BOECHAT PAIONE",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: null,
    indIndisponibilidade: false,
  },
  {
    codigo: "100965993",
    cnpj: "50944198000130",
    crm: null,
    nome: "HOSPITAL SAO VICENTE DE PAULO",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "RUA  SAO VICENTE DE PAULO",
      complemento: "",
      numero: "000223",
      bairro: "VILA ARGOS VELHA",
      codigoCidade: "9295",
      cep: "13201625",
      latitude: -23.1837783,
      longitude: -46.8902194,
      codigoEndereco: "0",
      distancia: 48691.8474386156,
      cidade: "JUNDIAÍ",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "45838155",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "CONSULTA EM ANESTESIOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "DIÁLISE",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "HEMODIÁLISE ADULTO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "HEMODINÂMICA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "INTERNAÇÃO CIRÚRGICA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "LITOTRIPSIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
    ],
    qualificacoes: [],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedjundiai.com.br",
    codTipoItem: 3,
    cdUnimed: 127,
    dsUnimed: "UNIMED JUNDIAÍ",
    razaoSocial: "HOSPITAL DE CARIDADE SAO VICENTE DE PAULO",
    diretorTecnico: "IZANDRO REGIS DE BRITO SANTOS",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: "convenios@hsvicente.org.br",
    indIndisponibilidade: false,
  },
  {
    codigo: "100731117",
    cnpj: "4275687000129",
    crm: null,
    nome: "ALBERT SABIN HOSPITAL E MATERNIDADE LTDA",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "DA BAHIA",
      complemento: "",
      numero: "",
      bairro: "RECREIO ESTORIL",
      codigoCidade: "8928",
      cep: "12944060",
      latitude: -23.1175492,
      longitude: -46.5567066,
      codigoEndereco: "0",
      distancia: 49512.2644202308,
      cidade: "ATIBAIA",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "44145000",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "INTERNAÇÃO CIRÚRGICA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "INTERNAÇÃO EM UTI ADULTO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO-SOCORRO PEDIÁTRICO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "SERVIÇO DE MATERNIDADE",
        subespecialidade: false,
      },
    ],
    qualificacoes: [],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimeditatiba.com.br",
    codTipoItem: 3,
    cdUnimed: 540,
    dsUnimed: "UNIMED ITATIBA",
    razaoSocial: "ALBERT SABIN HOSPITAL E MATERNIDADE LTDA",
    diretorTecnico: "FILIPPO CAMPIONE",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: null,
    indIndisponibilidade: false,
  },
  {
    codigo: "100940103",
    cnpj: "56898356000149",
    crm: null,
    nome: "IRMANDADE DA SANTA CASA DE MISERICORDIA DE SANTA ISABEL",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "AVENIDA GUILHERME ALFIERI",
      complemento: "",
      numero: "205",
      bairro: "PQ SAO BENEDITO",
      codigoCidade: "9608",
      cep: "7500000",
      latitude: -23.3191988,
      longitude: -46.2239934,
      codigoEndereco: "0",
      distancia: 49949.9442628493,
      cidade: "SANTA ISABEL",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "46561333",
          tipo: 1,
          indWhatsapp: false,
        },
        {
          ddd: "11",
          numero: "46562294",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO ATENDIMENTO GERAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO SOCORRO ADULTO",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "SERVIÇO DE MATERNIDADE",
        subespecialidade: false,
      },
    ],
    qualificacoes: [
      {
        codQualificacao: "notivisa",
        nomeQualificacao: "Comunicação de eventos adversos",
        codigo: "6",
      },
    ],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedguarulhos.com.br",
    codTipoItem: 3,
    cdUnimed: 284,
    dsUnimed: "UNIMED GUARULHOS",
    razaoSocial: "IRMANDADE DA SANTA CASA DE MISERICORDIA DE SANTA ISABEL",
    diretorTecnico: "MARTINO JOSÉ PIATTO",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: "AUTORIZACAO.SCSI@OUTLOOK.COM",
    indIndisponibilidade: false,
  },
  {
    codigo: "100965994",
    cnpj: "2240617000100",
    crm: null,
    nome: "HOSPITAL ISRAELITA ST. JAMES DE JARINU LTDA",
    foto: null,
    rating: null,
    recursoProprio: false,
    urgenciaEmergencia: false,
    favorito: false,
    endereco: {
      logradouro: "AVENIDA JOSE MANARA",
      complemento: "",
      numero: "000450",
      bairro: "FIM DO CAMPO",
      codigoCidade: "9283",
      cep: "13240000",
      latitude: -23.1105798,
      longitude: -46.7294534,
      codigoEndereco: "0",
      distancia: 50403.1821565082,
      cidade: "JARINU",
      uf: "SP",
      contatos: [
        {
          ddd: "11",
          numero: "23981100",
          tipo: 1,
          indWhatsapp: false,
        },
      ],
    },
    tipoRecurso: {
      codigo: "4",
      nome: "Hospital",
    },
    redes: [],
    especialidades: [
      {
        codigo: "0",
        nome: "CONSULTA EM CARDIOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM CLÍNICA MÉDICA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM DERMATOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM GINECOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM OFTALMOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM ORTOPEDIA E TRAUMATOLOGIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "CONSULTA EM PEDIATRIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "FISIOTERAPIA",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "HOSPITAL",
        subespecialidade: false,
      },
      {
        codigo: "0",
        nome: "PRONTO ATENDIMENTO ADULTO",
        subespecialidade: false,
      },
    ],
    qualificacoes: [],
    facilidades: [],
    permitirAgendamentoOnline: false,
    permitirSolicitacaoAgendamento: false,
    proximaAgendaDisponivel: "",
    observacao: null,
    site: "www.unimedjundiai.com.br",
    codTipoItem: 3,
    cdUnimed: 127,
    dsUnimed: "UNIMED JUNDIAÍ",
    razaoSocial: "HOSPITAL ISRAELITA ST. JAMES DE JARINU LTDA",
    diretorTecnico: "ELIANA SATIKO HIROSE MARQUES PEREIRA",
    tipoPrestador: "PRESTADOR TOP/SRR",
    codPesquisaGme: "0",
    procedimentos: [],
    observacaoGme: null,
    endEmail: "credenciamento@hnj.com.br",
    indIndisponibilidade: false,
  },
];
