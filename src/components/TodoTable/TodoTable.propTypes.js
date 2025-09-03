
import PropTypes from 'prop-types';

export const todoPropTypes = PropTypes.shape({
  id: PropTypes.number.isRequired,
  todo: PropTypes.string.isRequired,
  completed: PropTypes.bool.isRequired,
  userId: PropTypes.number.isRequired,
});