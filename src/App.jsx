import { useEffect, useRef, useState } from 'react'
import styled, { keyframes } from 'styled-components'
import Foto from './assets/pessoa.jpg'
import Background1 from './assets/background1.jpg'


const FadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }

`

const Informacao = styled.div`
  background-image: url(${Background1});
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
  font-size: 1.2rem;
  filter: blur();
`

const InforConteiner = styled.div`
  width: 100%;
  background-color: #f0f8ffba;
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  p{
    width: 60%;
    text-align: justify;
    opacity: 0;
    transition: opacity 0.8s ease, transform 0.8s ease;
    &.visivel {
    animation: ${FadeIn} 0.8s forwards;
    }
  }

`

function App() {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisivel(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <>
      
      <Informacao>

        <InforConteiner>
          <img src={Foto} alt="" style={{width: "300px", height: "300px", borderRadius: "50%"}}/>

          <h2>Aelson Carvalho Fernandes</h2>

          <p ref={ref} className={visivel ? 'visivel' : ''}>Sou um profissional em início de carreira na área de Tecnologia da Informação, com experiência em Suporte Técnico e formação em Desenvolvimento Fullstack, com foco em backend. Tenho interesse em aprender continuamente e aplicar meus conhecimentos para criar soluções eficientes e confiáveis.</p>
          
          <p ref={ref} className={visivel ? 'visivel' : ''}>Tenho experiência prática em manutenção de sistemas, atendimento a usuários e desenvolvimento de aplicações web, e busco contribuir para projetos que valorizem tecnologia, inovação e boas práticas de desenvolvimento. Estou motivado a crescer profissionalmente e a enfrentar novos desafios na área de TI.</p>
        </InforConteiner>
        
        
      </Informacao>

    </>
  )
}

export default App
