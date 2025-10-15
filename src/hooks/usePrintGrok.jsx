import { useCallback } from "react";

/**
 * Hook personalizado para impressão nativa de componentes React sem bibliotecas de terceiros.
 * @param {Object} options - Opções de configuração para a impressão.
 * @param {string} [options.documentTitle] - Título do documento ao salvar como arquivo.
 * @param {string} [options.pageStyle] - Estilos CSS personalizados para a impressão.
 * @param {string} [options.bodyClass] - Classes CSS para o body do iframe de impressão.
 * @param {Function} [options.onBeforePrint] - Callback executado antes da impressão.
 * @param {Function} [options.onAfterPrint] - Callback executado após o fechamento do diálogo de impressão.
 * @param {boolean} [options.preserveAfterPrint] - Preservar o iframe após a impressão (útil para depuração).
 * @returns {Object} - Objeto contendo a referência do conteúdo e a função de impressão.
 */
export const useNativePrintGrok = ({
  documentTitle = "Documento",
  pageStyle = "",
  bodyClass = "",
  onBeforePrint,
  onAfterPrint,
  preserveAfterPrint = false,
  contentRef,
} = {}) => {
  // Função de impressão
  const print = useCallback(async () => {
    if (!contentRef.current) {
      console.error(
        "Nenhum conteúdo para imprimir. Certifique-se de atribuir uma referência válida."
      );
      return;
    }

    // Executa o callback onBeforePrint, se fornecido
    if (onBeforePrint) {
      try {
        await onBeforePrint();
      } catch (error) {
        console.error("Erro em onBeforePrint:", error);
        return;
      }
    }

    // Cria um iframe temporário para impressão
    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "none";
    document.body.appendChild(iframe);

    const printWindow = iframe.contentWindow;
    const printDocument = printWindow.document;

    // Define o título do documento
    printDocument.title = documentTitle;

    // Copia todos os estilos do documento principal
    const styles = Array.from(
      document.querySelectorAll('style, link[rel="stylesheet"]')
    );
    styles.forEach((style) => {
      if (style.tagName === "STYLE") {
        const styleClone = printDocument.createElement("style");
        styleClone.textContent = style.textContent;
        printDocument.head.appendChild(styleClone);
      } else if (style.tagName === "LINK") {
        const linkClone = printDocument.createElement("link");
        linkClone.rel = "stylesheet";
        linkClone.href = style.href;
        printDocument.head.appendChild(linkClone);
      }
    });

    // Adiciona estilos personalizados para impressão, se fornecidos
    const styleElement = printDocument.createElement("style");
    if (pageStyle) {
      styleElement.textContent = pageStyle;
      printDocument.head.appendChild(styleElement);
    } else {
      styleElement.textContent = `
      @page { margin: 0; padding: 0; }

      @media print{
            *{
              print-color-adjust: exact !important; 
              -webkit-print-color-adjust: exact !important;
            }
        }`;
      printDocument.head.appendChild(styleElement);
    }

    // Aplica classes ao body do iframe, se fornecidas
    if (bodyClass) {
      printDocument.body.className = bodyClass;
    }

    // Copia o conteúdo do elemento referenciado
    const contentClone = contentRef.current.cloneNode(true);
    printDocument.body.appendChild(contentClone);

    // Garante que o iframe esteja pronto antes de imprimir
    printWindow.onload = () => {
      // Dispara a impressão
      printWindow.print();

      // Adiciona um listener para o evento afterprint
      printWindow.onafterprint = () => {
        if (onAfterPrint) {
          onAfterPrint();
        }
        // Remove o iframe, a menos que preserveAfterPrint seja true
        if (!preserveAfterPrint) {
          document.body.removeChild(iframe);
        }
      };
    };

    // Força a impressão imediatamente (alguns navegadores podem exigir isso)
    printDocument.close();
    printWindow.focus();
    printWindow.print();
  }, [
    contentRef,
    documentTitle,
    pageStyle,
    bodyClass,
    onBeforePrint,
    onAfterPrint,
    preserveAfterPrint,
  ]);

  return {
    print, // Função para disparar a impressão
  };
};
