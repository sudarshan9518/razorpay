import React from 'react';
import './ProductCard.css';
import PaymentButton from './paymentButton';

const ProductCard = ({ image, title, description, price }) => {
    const handleBuyNow = () => {
        alert(`Added ${title} to cart!`);
    };

    return (
        <div className="product-card">
            <img src={image} alt={title} className="product-image" />
            <h2 className="product-title">{title}</h2>
            <p className="product-description">{description}</p>
            <p className="product-price">{price.amount/100} {price.currency}</p>
            <PaymentButton/>
        </div>
    );
};

export default ProductCard;