import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Centralized configurations for toasts
const toastConfig = {
  position: 'top-right',
  autoClose: 4000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: 'dark', // Fits the dark mode theme of our app
};

/**
 * Show a success toast message
 * @param {string} message - Message to display
 */
export const successToast = (message) => {
  toast.success(message, toastConfig);
};

/**
 * Show an error toast message
 * @param {string} message - Message to display
 */
export const errorToast = (message) => {
  toast.error(message, toastConfig);
};

/**
 * Show an info toast message
 * @param {string} message - Message to display
 */
export const infoToast = (message) => {
  toast.info(message, toastConfig);
};

/**
 * Show a warning toast message
 * @param {string} message - Message to display
 */
export const warnToast = (message) => {
  toast.warn(message, toastConfig);
};

// Also export default toast object
const toastUtility = {
  success: successToast,
  error: errorToast,
  info: infoToast,
  warn: warnToast,
};

export default toastUtility;
