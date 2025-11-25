import { createContext, useContext, useState } from "react";

const FormDataContext = createContext();

export const FormDataProvider = ({ children }) => {
    const [formData, setFormData] = useState([]);

    const addFormData = (data) => {
        setFormData((prev) => [...prev, data]);
    };

    return (
        <FormDataContext.Provider value={{ formData, addFormData }}>
            {children}
        </FormDataContext.Provider>
    );
};

export const useFormData = () => useContext(FormDataContext);