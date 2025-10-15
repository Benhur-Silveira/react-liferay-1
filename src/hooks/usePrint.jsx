import { useRef, useCallback } from "react";

export const usePrint = (options = {}) => {
  const {
    contentRef,
    onBeforePrint,
    onAfterPrint,
    onPrintError,
    documentTitle,
    removeAfterPrint = true,
    pageStyle = "",
    copyStyles = true,
    copyComputedStyles = false,
  } = options;

  const isPrintingRef = useRef(false);

  const handlePrint = useCallback(async () => {
    if (isPrintingRef.current || !contentRef.current) return;

    try {
      isPrintingRef.current = true;

      // Executa callback antes da impressão
      if (onBeforePrint) {
        await onBeforePrint();
      }

      // Cria iframe oculto
      const iframe = document.createElement("iframe");
      iframe.style.position = "absolute";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "none";
      iframe.style.visibility = "hidden";
      document.body.appendChild(iframe);

      const iframeWindow = iframe.contentWindow;
      const iframeDoc = iframeWindow.document;

      if (!iframeDoc) {
        throw new Error("Não foi possível acessar o documento do iframe");
      }

      // Constrói o HTML como string
      let htmlContent = "<!DOCTYPE html><html><head>";

      // Define título do documento
      if (documentTitle) {
        htmlContent += `<title>${documentTitle}</title>`;
      }

      // Copia estilos da página principal
      if (copyStyles) {
        const styles = document.querySelectorAll(
          'style, link[rel="stylesheet"]'
        );
        styles.forEach((style) => {
          if (style.tagName === "STYLE") {
            htmlContent += `<style>${style.innerHTML}</style>`;
          } else if (style.tagName === "LINK") {
            htmlContent += `<link rel="stylesheet" href="${style.href}" type="text/css">`;
          }
        });
      }

      // Adiciona estilos customizados para impressão
      if (pageStyle) {
        htmlContent += `<style>${pageStyle}</style>`;
      }

      // Estilos padrão para impressão
      htmlContent += `
        <style>
          @page {
            margin: 0;
            
          @media print {
           
            body {
            color-adjust: exact; 
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact; 
        }
            
           
          }
        </style>
      `;

      htmlContent += "</head><body>";

      // Clona o elemento
      const clonedElement = contentRef.current.cloneNode(true);

      // Copia estilos computados se solicitado (útil para frameworks sem CSS externo)
      if (copyComputedStyles) {
        const copyComputedStylesFn = (source, target) => {
          const sourceElements = [source, ...source.querySelectorAll("*")];
          const targetElements = [target, ...target.querySelectorAll("*")];

          sourceElements.forEach((sourceEl, index) => {
            const targetEl = targetElements[index];
            if (targetEl) {
              const computedStyle = window.getComputedStyle(sourceEl);
              const targetElStyle = targetEl.style;
              for (let i = 0; i < computedStyle.length; i++) {
                const propName = computedStyle[i];
                targetElStyle.setProperty(
                  propName,
                  computedStyle.getPropertyValue(propName)
                );
              }
            }
          });
        };

        copyComputedStylesFn(contentRef.current, clonedElement);
      }

      htmlContent += clonedElement.outerHTML;
      htmlContent += "</body></html>";

      // Escreve o conteúdo no iframe usando srcdoc
      iframe.srcdoc = htmlContent;

      // Aguarda o carregamento do iframe
      await new Promise((resolve) => {
        iframe.onload = () => {
          setTimeout(resolve, 250);
        };
      });

      // Executa a impressão
      iframeWindow.focus();
      iframeWindow.print();

      // Cleanup após impressão
      const cleanup = () => {
        if (removeAfterPrint && iframe.parentNode) {
          setTimeout(() => {
            document.body.removeChild(iframe);
          }, 100);
        }
        isPrintingRef.current = false;
        if (onAfterPrint) {
          onAfterPrint();
        }
      };

      // Detecta quando a impressão é concluída ou cancelada
      if ("onafterprint" in iframeWindow) {
        iframeWindow.onafterprint = cleanup;
      }

      // Fallback para navegadores que não suportam onafterprint
      setTimeout(cleanup, 1000);
    } catch (error) {
      isPrintingRef.current = false;
      if (onPrintError) {
        onPrintError(error);
      }
      console.error("Erro ao imprimir:", error);
    }
  }, [
    contentRef,
    onBeforePrint,
    onAfterPrint,
    onPrintError,
    documentTitle,
    removeAfterPrint,
    pageStyle,
    copyStyles,
    copyComputedStyles,
  ]);

  return {
    handlePrint,
    isPrinting: isPrintingRef.current,
  };
};

// Função auxiliar para criar ref do conteúdo a ser impresso
