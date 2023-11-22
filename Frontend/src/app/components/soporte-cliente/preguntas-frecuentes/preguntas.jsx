// components/FAQ.js
// import axios from 'axios';
import axiosInterceptorInstance from "../../../axios/interceptor";
import styles from "./preguntas.css";
import { useEffect, useState } from "react";
import Modal from "../editar-pregunta";
import { Button } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import {ENDPOINTS} from '../../../constants/endpoints'

const FAQ = ({ faqs,admin }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  return (
    <div className="faq-Container">
      {faqs?.map((faqs) => (
        <div key={faqs.id} className="faq-card">
          <div className="faq-edit">
          {admin==1?<Modal id={faqs.id} title={faqs.title} answer={faqs.answer}></Modal>:""}
          </div>
          <div className="faq-question">{faqs.title}</div>
          <div className="faq-answer">{faqs.answer}</div>
          <div>
          {admin==1?<Button sx={'color: #ffff'} aria-label="delete" onClick={()=>{
              const apiUrl = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
              axiosInterceptorInstance.delete(ENDPOINTS.deleteFAQ+faqs.id)
                .then(response => {
                    console.log('Pregunta frecuente creada exitosamente:', response.data);
                    window.location.reload();
                })
                .catch(error => {
                    console.error('Error al crear la pregunta frecuente:', error);
                });
            }}>
              <DeleteIcon />
            </Button>:""}
            
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQ;
