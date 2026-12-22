"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para agendar?",
    answer:
      "Use o link de agendamento para falar com a Tatiana, consultar os horários e combinar a data da consulta on-line.",
  },
  {
    question: "Quais são os focos da Tatiana?",
    answer:
      "Hipertrofia, emagrecimento e estética, com planos alimentares individuais pensados para a sua rotina e o seu objetivo.",
  },
  {
    question: "Onde consulto valores e formatos de atendimento?",
    answer:
      "Pergunte diretamente à Tatiana pelo link de agendamento sobre os valores e os formatos de atendimento disponíveis.",
  },
  {
    question: "Onde encontro a Tatiana no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
