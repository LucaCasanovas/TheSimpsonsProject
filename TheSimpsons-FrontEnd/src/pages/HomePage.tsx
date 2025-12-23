import { useNavigate } from 'react-router-dom';
import './HomePage.css';

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-page__container">
        <div className="home-page__overlay">
          <div className="home-page__overlay-content">
            <h1 className="home-page__title">Los Simpsons</h1>
            <p className="home-page__subtitle">Explora el mundo de Springfield</p>
            <button
              className="home-page__button"
              onClick={() => navigate('/characters')}
            >
              Ver Personajes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

