import React from 'react'
import"./Inputs.globalss.scss"

function InputSelect({text, initValue, options, handleChange, disabled}) {
  return (
    <div className="InputSelect_selectContainer">
        <div className="InputSelect_text">- {text}</div>
        <select value={initValue} onChange={handleChange} className="InputSelect_select" disabled={disabled}>
            <option value="">-- Selecciona una opción --</option>
            {options.map((option) => (
                <option key={option} value={option}>{option}</option>
            ))}
        </select>
     </div>
  )
}

export default InputSelect