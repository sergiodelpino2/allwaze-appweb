import React from 'react'
import"./Inputs.globalss.scss"

function InputValueInput({title, units, value, handleChange}) {
  return (
    <div className='InputValueInput_inputContainer'>
        <div className="InputValueInput_text">- {title}</div>
        <input className="InputValueInput_input" type="number" value={value} onChange={handleChange} min={50} max={2000} />
        <div className="InputValueInput_units">{units}</div>
    </div>
  )
}

export default InputValueInput