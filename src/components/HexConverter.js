import './HexConverter.css';
import { useState, useEffect } from 'react';

function HexConverter() {
  const [decimalInput, setDecimalInput] = useState('');
  const [hexResult, setHexResult] = useState('');
  const [error, setError] = useState('');

  const convertToHex = (decimalNum) => {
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
    
    if (number > 9007199254740991) {
      return { result: '', error: 'Число слишком большое (макс. 9 007 199 254 740 991)' };
    }
    
    // конвертация в (16ы)систему 
    try {
      const hexString = number.toString(16).toUpperCase();
      return { result: hexString, error: '' };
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
      setHexResult('');
      setError('');
      return;
    }

    const conversion = convertToHex(decimalInput);
    setHexResult(conversion.result);
    setError(conversion.error);
  }, [decimalInput]);

  // формирование числа, разбиваем по 2 символа
  const formatHex = (hexStr) => {
    if (!hexStr) return '';
    
    return hexStr.replace(/([0-9A-F]{2})/g, '$1 ').trim();
  };

  return (
    <div className="hex-converter">
      <h2>Конвертер в шестнадцатеричную систему</h2>
      
      <div className="hex-input-hex">
        <div className="input-group-hex">
          <label>Десятичное число:</label>
          <input
            type="number"
            value={decimalInput}
            onChange={handleInputChange}
            placeholder="Введите целое число"
            min="0"
            max="9007199254740991"
            step="1"
          />
        </div>
      </div>

      {(hexResult || error) && (
        <div className={`hex-result ${error ? 'error' : 'success'}`}>
          {error ? (
            <div className="error-message">{error}</div>
          ) : (
            <div className="conversion-result">
              <div className="decimal-value">{decimalInput}<sub>10</sub></div>
              <div className="equals">=</div>
              <div className="hex-value">
                0x{formatHex(hexResult)}<sub>16</sub>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="hex-info">
        <p>Введите целое положительное число от 0 до 9 007 199 254 740 991</p>
        <p>Шестнадцатеричные цифры: 0-9, A-F</p>
      </div>

      {hexResult && !error && (
        <div className="hex-table">
          <h4>Соответствие цифр:</h4>
          <div className="digit-pairs">
            <div className="digit-pair">
              <span>0-9</span>
              <span>→</span>
              <span>0-9</span>
            </div>
            <div className="digit-pair">
              <span>10-15</span>
              <span>→</span>
              <span>A-F</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HexConverter;