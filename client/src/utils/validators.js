export const validatePhone = (phone) => {
    const regex = /^\+?[1-9]\d{1,14}$/;
    return regex.test(phone);
  };
  
  export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
  
  export const validatePrice = (price) => {
    return !isNaN(price) && price > 0;
  };
  
  export const validateProductForm = (formData) => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!validatePrice(formData.price)) errors.price = 'Invalid price';
    if (!formData.category) errors.category = 'Category is required';
    return errors;
  };