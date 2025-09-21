import './HexToDecimal.css';
import { useState, useEffect } from 'react';

function HexToDecimal() {
  // хук состояния 
  const [hexInput, setHexInput] = useState(''); // введённое число 
  const [decimalResult, setDecimalResult] = useState(''); // результат
  const [error, setError] = useState(''); // ошибка

  const convertToDecimal = (hexStr) => {
    if (hexStr === '' || hexStr === null || hexStr === undefined) {
      return { result: '', error: '' };
    }
    
    if (!/^[0-9A-Fa-f]+$/.test(hexStr)) {
      return { result: '', error: 'Ошибка: введите шестнадцатеричное число (0-9, A-F)' };
    }
    
    // макс 8
    if (hexStr.length > 8) {
      return { result: '', error: 'Ошибка: слишком длинное число (макс. 8 символов)' };
    }
    
    // конвертация в (10)систему
    try {
      const decimalNumber = parseInt(hexStr, 16);
      
      if (isNaN(decimalNumber)) {
        return { result: '', error: 'Ошибка конвертации' };
      }
      
      return { result: decimalNumber, error: '' };
    } catch (error) {
      return { result: '', error: 'Ошибка конвертации' };
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value.toUpperCase();
    // фильтр ток нужные символы 
    const filteredValue = value.replace(/[^0-9A-F]/g, '');
    setHexInput(filteredValue);
  };

  useEffect(() => {
    if (hexInput === '') {
      setDecimalResult('');
      setError('');
      return;
    }

    const conversion = convertToDecimal(hexInput);
    setDecimalResult(conversion.result);
    setError(conversion.error);
  }, [hexInput]);

  // формирование числа, разбиваем по 2 символа
  const formatHex = (hexStr) => {
    if (!hexStr) return '';
    
    return hexStr.replace(/([0-9A-F]{2})/g, '$1 ').trim();
  };

  return (
    <div className="hex-to-decimal">
      <h2>Конвертер из шестнадцатеричной в десятичную систему</h2>
      
      <div className="hex-input">
        <div className="input-group-hextodec">
          <label>Шестнадцатеричное число:</label>
          <input
            type="text"
            value={hexInput}
            onChange={handleInputChange}
            placeholder="Введите число (0-9, A-F)"
            maxLength="8"
            pattern="[0-9A-F]*"
            style={{ textTransform: 'uppercase' }}
          />
          <div className="input-hint">
            Максимум 8 символов ({hexInput.length}/8) 
          </div>
        </div>
      </div>

      {(decimalResult !== '' || error) && (
        <div className={`conversion-result ${error ? 'error' : 'success'}`}>
          {error ? (
            <div className="error-message">{error}</div>
          ) : (
            <div className="result-content">
              <div className="hex-display">
                0x{formatHex(hexInput)}<sub>16</sub>
              </div>
              <div className="equals">=</div>
              <div className="decimal-display">
                {decimalResult.toLocaleString()}<sub>10</sub>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="conversion-info">
        <p>Введите шестнадцатеричное число, содержащее цифры 0-9 и буквы A-F</p>
        <p>Максимальная длина: 8 символов (максимальное значение: FFFFFFFF = 4 294 967 295)</p>
      </div>

      {hexInput && !error && (
        <div className="hex-table">
          <h4>Соответствие цифр:</h4>
          <div className="digit-grid">
            <div className="digit-row">
              <span className="hex-digit">0-9</span>
              <span>→</span>
              <span className="dec-digit">0-9</span>
            </div>
            <div className="digit-row">
              <span className="hex-digit">A</span>
              <span>→</span>
              <span className="dec-digit">10</span>
            </div>
            <div className="digit-row">
              <span className="hex-digit">B</span>
              <span>→</span>
              <span className="dec-digit">11</span>
            </div>
            <div className="digit-row">
              <span className="hex-digit">C</span>
              <span>→</span>
              <span className="dec-digit">12</span>
            </div>
            <div className="digit-row">
              <span className="hex-digit">D</span>
              <span>→</span>
              <span className="dec-digit">13</span>
            </div>
            <div className="digit-row">
              <span className="hex-digit">E</span>
              <span>→</span>
              <span className="dec-digit">14</span>
            </div>
            <div className="digit-row">
              <span className="hex-digit">F</span>
              <span>→</span>
              <span className="dec-digit">15</span>
            </div>
          </div>
        </div>
      )}

      {hexInput && !error}
    </div>
  );
}

export default HexToDecimal;