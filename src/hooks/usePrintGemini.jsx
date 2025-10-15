import { useCallback } from "react";

// Função auxiliar para forçar a execução assíncrona
const deferExecution = (fn) => setTimeout(fn, 0);

export const useNativePrint = (
  componentRef,
  options = {
    onBeforePrint: null,
    onAfterPrint: null,
    pageStyle: "",
    bodyClass: "",
  }
) => {
  const { documentTitle, onBeforePrint, onAfterPrint, pageStyle, bodyClass } =
    options;

  const handlePrint = useCallback(() => {
    const content = componentRef.current;

    if (!content) {
      console.error(
        "Nenhum elemento para imprimir encontrado. Verifique a ref."
      );
      return;
    }

    // 1. CHAMA onBeforePrint e inicia a criação do iframe (TAREFA RÁPIDA)
    if (onBeforePrint) {
      onBeforePrint();
    }

    const printWindow = window.document.createElement("iframe");
    printWindow.style.position = "absolute";
    printWindow.style.top = "-1000px";
    printWindow.style.left = "-1000px";
    printWindow.style.width = "0";
    printWindow.style.height = "0";
    printWindow.setAttribute("aria-hidden", "true");

    // Função para limpar o iframe após a impressão
    const cleanup = () => {
      setTimeout(() => {
        if (document.body.contains(printWindow)) {
          document.body.removeChild(printWindow);
        }
      }, 500);
    };

    // 2. Anexa o iframe ao body. O restante do trabalho será feito de forma assíncrona.
    document.body.appendChild(printWindow);

    // 3. OTIMIZAÇÃO: Inicia a manipulação do DOM e a impressão APÓS liberar o thread do clique
    deferExecution(() => {
      const printDocument = printWindow.contentWindow.document;

      // --- INÍCIO DA MANIPULAÇÃO DO DOM DO IFRAME (Trabalho Pesado) ---

      printDocument.title = documentTitle;
      let titleTag = printDocument.head.querySelector("title");
      if (!titleTag) {
        titleTag = printDocument.createElement("title");
        printDocument.head.appendChild(titleTag);
      }
      titleTag.textContent = documentTitle;

      // ADICIONA bodyClass
      if (bodyClass) {
        printDocument.body.className = bodyClass;
      }

      // INJEÇÃO DOS ESTILOS
      const style = printDocument.createElement("style");
      style.innerHTML = `
            @page{ margin: 0; padding:0; }
            @media print {
                * {   
                    print-color-adjust: exact !important; 
                    -webkit-print-color-adjust: exact !important;
                }
            }
            ${pageStyle}
        `;
      printDocument.head.appendChild(style);

      // Cópia dos links de estilo
      const links = Array.from(
        document.querySelectorAll('link[rel="stylesheet"]')
      );
      links.forEach((link) => {
        const clonedLink = link.cloneNode(true);
        printDocument.head.appendChild(clonedLink);
      });

      // Cópia dos blocos de estilo internos
      const styles = Array.from(document.querySelectorAll("style"));
      styles.forEach((s) => {
        const clonedStyle = s.cloneNode(true);
        printDocument.head.appendChild(clonedStyle);
      });

      // Adiciona o conteúdo clonado (O MAIS PESADO)
      const contentToPrint = content.cloneNode(true);
      printDocument.body.appendChild(contentToPrint);

      // --- FIM DA MANIPULAÇÃO DO DOM DO IFRAME ---

      // 4. Dispara a impressão
      printWindow.contentWindow.focus();
      printWindow.contentWindow.print();

      // Configuração do listener onAfterPrint
      const mediaQueryList = printWindow.contentWindow.matchMedia("print");

      const handlePrintEnd = (mql) => {
        if (!mql.matches) {
          // CHAMADA onAfterPrint
          if (onAfterPrint) {
            onAfterPrint();
          }

          mediaQueryList.removeEventListener("change", handlePrintEnd);
          cleanup();
        }
      };

      mediaQueryList.addEventListener("change", handlePrintEnd);
    });
  }, [
    componentRef,
    documentTitle,
    onBeforePrint,
    onAfterPrint,
    pageStyle,
    bodyClass,
  ]);

  return handlePrint;
};
