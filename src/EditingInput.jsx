import React from 'react';
import './App.css';

function EditingInput({ label, placeholder, value, onChange, variant = 'primary' }) {
    return (
    <div className={`editing-input ${variant}`}>
        {label && <label className="editing-label">{label}</label>}
        <input
        className="editing-field"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        />
    </div>
    );
}

export default EditingInput;