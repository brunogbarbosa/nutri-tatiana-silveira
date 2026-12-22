import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import { whatsappLink } from "@/lib/site";
import styles from "./process.module.css";

const steps = [
  { number: "01", title: "Envie uma mensagem", description: "Chame a Tatiana pelo link de agendamento e conte que você quer marcar uma consulta." },
  { number: "02", title: "Tire suas dúvidas", description: "Pergunte sobre valores, horários e como funciona o atendimento on-line." },
  { number: "03", title: "Combine o horário", description: "Escolha um horário disponível e confirme o agendamento com a Tatiana." },
];

export function Process() {
  return (
    <section className={styles.section} id="como-funciona" tabIndex={-1} aria-labelledby="process-heading">
      <div className="section-kicker" data-reveal><span>02 / COMO FUNCIONA</span></div>
      <div className={styles.introduction}>
        <h2 id="process-heading" data-reveal>Como agendar<br /><em>sua consulta</em></h2>
        <p data-reveal>Fale diretamente com a Tatiana pelo link de agendamento.</p>
      </div>
      <ol className={styles.steps} aria-label="Primeiros passos para agendar sua consulta">
        {steps.map((step,index)=>(
          <li key={step.number} className={styles.step} data-reveal="up" data-delay={index*120}>
            <div className={styles.stepTop}><span className={styles.number}>{step.number}</span><span className={styles.line} /><span className={styles.point} /></div>
            <h3>{step.title}</h3><p>{step.description}</p>
            <span className={styles.icon} aria-hidden="true">{index===1?<MotionIcon />:<LeafIcon />}</span>
          </li>
        ))}
      </ol>
      <a className="text-link" href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-reveal>Agendar consulta <ArrowUpRight /></a>
    </section>
  );
}
