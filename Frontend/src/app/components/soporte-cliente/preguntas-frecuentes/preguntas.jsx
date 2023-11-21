// components/FAQ.js
// import axios from 'axios';
import axios from "../../../axios/interceptor";
import styles from "./preguntas.css";
import { useEffect, useState } from "react";
import Modal from "../editar-pregunta";

const FAQ = ({ faqs }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="faq-Container">
      {faqs?.map((faqs) => (
        <div key={faqs.id} className="faq-card">
          <div className="faq-edit">
            <Modal id={faqs.id} title={faqs.title} answer={faqs.answer}></Modal>
          </div>
          <div className="faq-question">{faqs.title}</div>
          <div className="faq-answer">{faqs.answer}</div>
        </div>
      ))}
    </div>
  );
};

export default FAQ;
