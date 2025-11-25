import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

function Button({ children, primary, secondary, danger, success, warning, outline, rounded , ...rest}) {
  

  const buttonClass = classNames('px-3 py-1.5 border-500 flex items-center', rest.className, {
    'bg-blue-500 text-white-500 border-blue-500': primary,
    'bg-gray-200 text-gray-800 border-gray-200': secondary,
    'bg-red-500 text-white-500 border-red-500': danger,
    'bg-green-500 text-white border-green-500': success,
    'bg-yellow-500 text-white border-yellow-500': warning,
    'bg-white border-transparent': outline,
    'rounded-full': rounded,
    "text-white":!outline && (primary || secondary || success || warning || danger),
  "bg-white": outline,
    'text-blue-500 border-blue-500': outline && primary,
    'text-gray-800 border-gray-200': outline && secondary,  
    'text-red-500 border-red-500': outline && danger,
    'text-green-500 border-green-500': outline && success,
    'text-yellow-500 border-yellow-500': outline && warning,
  });


  return <button {...rest} className={buttonClass}>{children}</button>;
}



Button.propTypes = {
  primary: PropTypes.bool,
  secondary: PropTypes.bool,
  danger: PropTypes.bool,
  success: PropTypes.bool,
  warning: PropTypes.bool,
  outline: PropTypes.bool,
  rounded: PropTypes.bool,
  children: PropTypes.node,

  // Custom prop validation for variations
  checkVariationvalidation: function (props, propName, componentName) {
    const { primary, secondary, danger, success, warning } = props;

    const count =
      Number(!!primary) +
      Number(!!secondary) +
      Number(!!danger) +
      Number(!!success) +
      Number(!!warning);
console.log(`count: ${count}`);

    if (count > 1) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. Only one of primary, secondary, danger, success, or warning can be true.`
      );
    }
    return null; // Validation passed
  },
};

export default Button;
