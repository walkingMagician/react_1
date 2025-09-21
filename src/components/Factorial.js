import './Factorial.css';
import { useState, useEffect } from 'react';

function Factorial() {
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('');

  const calculateFactorial = (n) => {
    if (n === '' || n === null || n === undefined) {
      return '';
    }
    
    if (typeof n !== 'number' || !Number.isInteger(n)) {
      return 'Ошибка: введите целое число';
    }
    
    if (n < 0) {
      return 'Ошибка: нельзя вычислить факториал отрицательного числа';
    }
    
    if (n > 170) {
      return 'Ошибка: число слишком большое (макс. 170)';
    }
    
    if (n === 0 || n === 1) {
      return 1;
    }
    
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
  };

  // автомат вычисления
  useEffect(() => {
    if (inputValue === '') {
      setResult('');
      return;
    }

    const number = parseInt(inputValue);
    if (isNaN(number)) {
      setResult('Введите число');
    } else {
      const factorialResult = calculateFactorial(number);
      setResult(factorialResult);
    }
  }, [inputValue]);

  return (
    <div className="factorial">
      <h2>Калькулятор факториала</h2>
      
      <div className="factorial-input">
        <input
          type="number"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Введите число"
          min="0"
          max="170"
        />
      </div>

      {result !== '' && (
        <div className="factorial-result">
          {inputValue && (
            <div className="factorial-expression">
              {inputValue}! = {result}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Factorial;