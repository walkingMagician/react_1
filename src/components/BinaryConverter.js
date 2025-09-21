import './BinaryConverter.css';
import { useState, useEffect } from 'react';

function BinaryConverter() {
  const [decimalInput, setDecimalInput] = useState('');
  const [binaryResult, setBinaryResult] = useState('');
  const [error, setError] = useState('');

  const convertToBinary = (decimalNum) => {
    if (decimalNum === '' || decimalNum === null || decimalNum === undefined) {
      return { result: '', error: '' };
    }
    
    if (isNaN(decimalNum)) {
      return { result: '', error: 'Ошибка: введите число' };
    }
    
    if (!Number.isInteger(parseFloat(decimalNum))) {
      return { result: '', error: 'Ошибка: введите целое число' };
    }
    
    const number = parseInt(decimalNum);
    
    if (number < 0) {
      return { result: '', error: 'Ошибка: введите положительное число' };
    }
    
    if (number > 4294967295) {
      return { result: '', error: 'Число слишком большое (макс. 4 294 967 295)' };
    }
    
    // конвертация двоичного числа
    try {
      const binaryString = number.toString(2);
      return { result: binaryString, error: '' };
    } catch (error) {
      return { result: '', error: 'Ошибка конвертации' };
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setDecimalInput(value);
  };

  // автомат
  useEffect(() => {
    if (decimalInput === '') {
      setBinaryResult('');
      setError('');
      return;
    }

    const conversion = convertToBinary(decimalInput);
    setBinaryResult(conversion.result);
    setError(conversion.error);
  }, [decimalInput]);

  // разбивка числа по 4 ьита, фомируем двоичное число
  const formatBinary = (binaryStr) => {
    if (!binaryStr) return '';
    
    return binaryStr.replace(/(\d{4})/g, '$1 ').trim();
  };

  return (
    <div className="binary-converter">
      <h2>Конвертер в двоичную систему</h2>
      
      <div className="binary-input">
        <div className="input-group-binary">
          <label>Десятичное число:</label>
          <input
            type="number"
            value={decimalInput}
            onChange={handleInputChange}
            placeholder="Введите целое число"
            min="0"
            max="4294967295"
            step="1"
          />
        </div>
      </div>

      {(binaryResult || error) && (
        <div className={`binary-result ${error ? 'error' : 'success'}`}>
          {error ? (
            <div className="error-message">{error}</div>
          ) : (
            <div className="conversion-result">
              <div className="decimal-value">{decimalInput}<sub>10</sub></div>
              <div className="equals">=</div>
              <div className="binary-value">
                {formatBinary(binaryResult)}<sub>2</sub>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="binary-info">
        <p>Введите целое положительное число от 0 до 4 294 967 295</p>
      </div>
    </div>
  );
}

export default BinaryConverter;