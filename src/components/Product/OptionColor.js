import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from './Product.module.scss';

const prepareColorClassName = color => {
  return styles[
    'color' + color[0].toUpperCase() + color.substr(1).toLowerCase()
  ];
};

const OptionColor = ({ colors, currentColor, setCurrentColor }) => {
  return (
    <ul className={styles.choices}>
      {colors.map(color => (
        <li key={color}>
          <button
            type="button"
            className={clsx(
              prepareColorClassName(color),
              color === currentColor && styles.active
            )}
            onClick={() => setCurrentColor(color)}
          />
        </li>
      ))}
    </ul>
  );
};

OptionColor.propTypes = {
  colors: PropTypes.array.isRequired,
  currentColor: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
};

export default OptionColor;
