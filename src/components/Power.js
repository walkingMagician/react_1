import './Power.css'

import { useState, useEffect } from 'react';

function Power() {
  const [base, setBase] = useState('');
  const [exponent, setExponent] = useState('');
  const [result, setResult] = useState('');

  const calculatePower = (baseNum, expNum) => {
    if (baseNum === '' || expNum === '') {
      return '';
    }
    
    if (isNaN(baseNum) || isNaN(expNum)) {
      return 'Ошибка: введите числа';
    }
    
    if (baseNum < 0 && !Number.isInteger(expNum)) {
      return 'Ошибка: дробная степень отрицательного числа не определена';
    }
    
    try {
      const powerResult = Math.pow(baseNum, expNum);
      
      if (!isFinite(powerResult)) {
        return 'Результат слишком большой';
      }
      
      return powerResult;
    } catch (error) {
      return 'Ошибка вычисления';
    }
  };

  const handleBaseChange = (e) => {
    setBase(e.target.value);
  };

  const handleExponentChange = (e) => {
    setExponent(e.target.value);
  };

  // автомат вычисления 
  useEffect(() => {
    if (base === '' || exponent === '') {
      setResult('');
      return;
    }

    const baseNum = parseFloat(base);
    const expNum = parseFloat(exponent);
    
    if (isNaN(baseNum) || isNaN(expNum)) {
      setResult('Введите числа');
    } else {
      const powerResult = calculatePower(baseNum, expNum);
      setResult(powerResult);
    }
  }, [base, exponent]);

  return (
    <div className="power">
      <h2>Калькулятор степени</h2>
      
      <div className="power-inputs">
        <div className="input-group-power">
          <label>Основание:</label>
          <input
            type="number"
            value={base}
            onChange={handleBaseChange}
            placeholder="Число"
          />
        </div>
        
        <div className="input-group-power">
          <label>Степень:</label>
          <input
            type="number"
            value={exponent}
            onChange={handleExponentChange}
            placeholder="Степень"
          />
        </div>
      </div>

      {result !== '' && (
        <div className="power-result">
          <div className="power-expression">
            {base}<sup>{exponent}</sup> = {result}
          </div>
        </div>
      )}
    </div>
  );
}

export default Power;