import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Hipertrofia", detail: "Alimentação alinhada ao treino para quem busca ganho de massa muscular, com atenção à proteína, à energia do dia e à constância.", Icon: MotionIcon },
  { title: "Emagrecimento", detail: "Acompanhamento para reduzir gordura preservando massa muscular, com um plano que considera fome, rotina e preferências — sem depender de perfeição.", Icon: LeafIcon },
  { title: "Estética e plano individual", detail: "Planos individuais voltados também à estética e à composição corporal, ajustados ao seu momento e revisados ao longo do acompanhamento.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Um plano feito<br /><em>para você.</em></h2>
          <p className={styles.note} data-reveal>Hipertrofia, emagrecimento e estética pedem estratégia e constância. O plano é individual: parte da sua rotina, do seu treino e do seu objetivo para construir escolhas sustentáveis no dia a dia.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
