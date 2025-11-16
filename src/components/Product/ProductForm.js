import React from 'react';
import PropTypes from 'prop-types';
import styles from './Product.module.scss';
import OptionColor from './OptionColor';
import OptionSize from './OptionSize';
import Button from '../Button/Button';

const ProductForm = ({
  colors,
  sizes,
  currentColor,
  currentSize,
  setCurrentColor,
  setCurrentSize,
  title,
  price,
}) => {
  const handleSubmit = e => {
    e.preventDefault();
    console.log('--- ADD TO CART ---');
    console.log('Product:', title);
    console.log('Size:', currentSize);
    console.log('Color:', currentColor);
    console.log('Price:', price + '$');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className={styles.sizes}>
        <h3 className={styles.optionLabel}>Sizes</h3>
        <OptionSize
          sizes={sizes}
          currentSize={currentSize}
          setCurrentSize={setCurrentSize}
        />
      </div>

      <div className={styles.colors}>
        <h3 className={styles.optionLabel}>Colors</h3>
        <OptionColor
          colors={colors}
          currentColor={currentColor}
          setCurrentColor={setCurrentColor}
        />
      </div>

      <Button type="submit" className={styles.button}>
        <span className="fa fa-shopping-cart" />
      </Button>
    </form>
  );
};

ProductForm.propTypes = {
  colors: PropTypes.arrayOf(PropTypes.string).isRequired,
  sizes: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      additionalPrice: PropTypes.number.isRequired,
    })
  ).isRequired,
  currentColor: PropTypes.string.isRequired,
  currentSize: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default ProductForm;
