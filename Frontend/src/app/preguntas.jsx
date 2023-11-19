// components/FAQ.js
import styles from './preguntas.css'
import { useState } from 'react';

const FAQ = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    
    <div className='faq-Container'>
      
      {data.map((item, index) => (
        <div key={index} className='faq-card'>
          <div className='faq-question'>{item.question}</div>
          <div className='faq-answer'>{item.answer}</div>
        </div>
      ))}
    </div>
  );
};

export default FAQ;


