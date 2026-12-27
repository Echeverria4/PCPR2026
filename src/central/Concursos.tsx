import RadarConcursos from "./RadarConcursos";

/*
 * Aba Concursos 2027 da Central: só o radar de concursos com as notícias (pedidos de 26/12/26; prioridade PPPR e PRF,
 * estudando pela PRF Policial 2). O quadro de matérias em comum fica só no cartão da Início (QuadroMaterias).
 */
export default function Concursos() {
  return (
    <div className="cq-pagina">
      <RadarConcursos />
    </div>
  );
}
