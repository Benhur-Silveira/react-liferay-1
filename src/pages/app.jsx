import { useRef } from "react";
import "../components/components.scss";
import { useNativePrint } from "../hooks/usePrintGemini";
import { useReactToPrint } from "react-to-print";
import { useNativePrintGrok } from "../hooks/usePrintGrok";

export const App = () => {
  const contentRef = useRef();

  const print = useNativePrint(contentRef, {});

  const handlePrint = useReactToPrint({
    contentRef: contentRef,
    documentTitle: "Eita",
  });

  const { print: printGrok } = useNativePrintGrok({
    contentRef,
  });

  return (
    <div className="container mt-5 d-flex flex-column gap-3 bg-green p-4">
      <Teste>{({ banana }) => <div>{banana}</div>}</Teste>
      <Teste>Otário</Teste>
      <button onClick={print}>Print GEMINI</button>
      <button onClick={handlePrint}>Print LIB</button>
      <button onClick={printGrok}>Print GROK</button>

      <div>
        <div ref={contentRef} className="bg-red p-3 ihuuu text-uppercase">
          <h1>EITa</h1>
        </div>
      </div>
    </div>
  );
};

const Teste = ({ children }) => {
  const banana = "Maçã";
  console.log(typeof children);
  return (
    <div>
      {typeof children === "function" ? children({ banana }) : children}
    </div>
  );
};
