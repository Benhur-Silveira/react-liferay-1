import { retorno } from "./teste";

export const CustonRecaptcha = () => {


  return (
    <form>
      <h2>Formulário com reCAPTCHA</h2>
      {/* Outros campos do formulário aqui */}
      <div
        className="g-recaptcha"
        data-action="LOGIN"
        data-sitekey="6LfWw8wrAAAAAMYDNqi0_QIBUeoX-hLeFCo8YrPD"
      >
        &nbsp;
      </div>
      <div dangerouslySetInnerHTML={{ __html: formataXml(retorno.content) }} />

      <button type="submit">Enviar</button>
    </form>
  );
};
