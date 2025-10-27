export const showSuccess = (message) => {
    alert(message);
  };
  
  export const showError = (message) => {
    alert(`Error: ${message}`);
  };
  
  export const showConfirmation = (message, callback) => {
    if (window.confirm(message)) {
      callback();
    }
  };