// components/FAQ.js
// import axios from 'axios';
import axios from '../../../axios/interceptor'
import styles from './preguntas.css'
import { useEffect, useState } from 'react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);


  const [faqs, setFaqs] = useState([]);
  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
        const response = await axios.get(apiUrl+'/faqs');
        setFaqs(response.data.faqs);
      } catch (error) {
        console.log("data",faqs)
        console.error('Error fetching data:', error);
      }
    };

    fetchFaqs();
  }, []);


  

  return (
    
    <div className='faq-Container'>

      {faqs.map((faqs) => (
        <div key={faqs.id} className='faq-card'>
          <div className='faq-question'>{faqs.title}</div>
          <div className='faq-answer'>{faqs.answer}</div>
        </div>
      ))}
    </div>
  );  
};

export default FAQ;


