import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from './Product.module.scss';

const OptionSize = ({ sizes, currentSize, setCurrentSize }) => {
  return (
    <ul className={styles.choices}>
      {sizes.map(size => (
        <li key={size.name}>
          <button
            type="button"
            className={clsx(
              size.name === currentSize && styles.active
            )}
            onClick={() => setCurrentSize(size.name)}
          >
            {size.name}
          </button>
        </li>
      ))}
    </ul>
  );
};

OptionSize.propTypes = {
  sizes: PropTypes.array.isRequired,
  currentSize: PropTypes.string.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
};

export default OptionSize;
