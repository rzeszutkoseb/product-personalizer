import React from 'react';
import PropTypes from 'prop-types';
import styles from './Product.module.scss';

const ProductImage = ({ name, title, currentColor }) => {
  const imageSrc = `${process.env.PUBLIC_URL}/images/products/shirt-${name}--${currentColor}.jpg`;

  return (
    <div className={styles.imageContainer}>
      <img
        className={styles.image}
        src={imageSrc}
        alt={`${title} - ${currentColor}`}
      />
    </div>
  );
};

ProductImage.propTypes = {
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  currentColor: PropTypes.string.isRequired,
};

export default ProductImage;
