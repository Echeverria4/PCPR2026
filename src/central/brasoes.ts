import bbLogo from "../assets/bb-logo.png";
import paranaBrasao from "../assets/parana-brasao.png";
import pcprBrasao from "../assets/pcpr-brasao.png";
import pfBrasao from "../assets/pf-brasao.png";
import pmprBrasao from "../assets/pmpr-brasao.png";
import prfBrasao from "../assets/prf-brasao.png";
import type { CursoId } from "../data/cursos";

/**
 * Brasão de cada curso, para a Central usar nos cartões e no "continuar".
 * Fica num arquivo leve (23/12/26): o Início e os hubs não arrastam junto a tela Meus Cursos e o banco que ela conta.
 */
export const BRASOES: Partial<Record<CursoId, string>> = {
  pcpr2026: pcprBrasao,
  "prf-adm": prfBrasao,
  "prf-policial": prfBrasao,
  "prf-policial-2": prfBrasao,
  "pf-agente": pfBrasao,
  "detran-pr": paranaBrasao,
  pmpr: pmprBrasao,
  "banco-brasil": bbLogo,
};
