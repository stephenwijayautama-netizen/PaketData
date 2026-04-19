import { useState } from "react";

export const useForm = ({ initialValues, validationRules, onSubmit }) => {
  const [values, setValues] = useState(initialValues || {});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (validationRules) {
      Object.keys(validationRules).forEach((field) => {
        const rule = validationRules[field];
        const value = values[field];

        if (rule.required && !value) {
          newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} wajib diisi`;
        } else if (rule.minLength && value?.length < rule.minLength) {
          newErrors[field] = `${field} minimal ${rule.minLength} karakter`;
        } else if (rule.pattern && !rule.pattern.test(value)) {
          newErrors[field] = rule.message || `${field} tidak valid`;
        }
      });
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } catch (err) {
        console.error("Submission error:", err);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    setErrors
  };
};
