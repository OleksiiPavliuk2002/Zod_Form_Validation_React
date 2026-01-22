import styles from './ErrorMessage.module.css';

type ErrorMessageProps = {
  message?: string;
  className?: string;
};

const ErrorMessage = ({ message, className }: ErrorMessageProps) => {
  if (!message) return null;
  return <p className={`${styles.errorMessage} ${className || ''}`}>{message}</p>;
};

export default ErrorMessage;
