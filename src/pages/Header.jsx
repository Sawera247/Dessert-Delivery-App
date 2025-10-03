import React from 'react';
import './Header.css';
import foodImg from '/food.png';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div className="header-container">
      <div className="header-text">
        <h1>SweetTreats</h1>
        <p>Treat yourself with our freshly made desserts! From cakes to pastries, every bite is a little moment of joy delivered to you.</p>
        <Link to={'/dessert'} className="start-btn">Eat Now!</Link>
      </div>
      <div className="header-image">
        <img src={foodImg} alt="Dessert" />
      </div>
    </div>
  );
};

export default Header;
