import './BinaryToDecimal.css';
import { useState, useEffect } from 'react';

function BinaryToDecimal() {
  const [binaryInput, setBinaryInput] = useState('');
  const [decimalResult, setDecimalResult] = useState('');
  const [error, setError] = useState('');

  const convertToDecimal = (binaryStr) => {
    if (binaryStr === '' || binaryStr === null || binaryStr === undefined) {
      return { result: '', error: '' };
    }
    
    if (!/^[01]+$/.test(binaryStr)) {
      return { result: '', error: 'Ошибка: введите двоичное число (только 0 и 1)' };
    }
    
    // макс длина 32
    if (binaryStr.length > 32) {
      return { result: '', error: 'Ошибка: слишком длинное число (макс. 32 бита)' };
    }
    
    // конвертация в десятичную систему
    try {
      const decimalNumber = parseInt(binaryStr, 2);
      
      if (isNaN(decimalNumber)) {
        return { result: '', error: 'Ошибка конвертации' };
      }
      
      return { result: decimalNumber, error: '' };
    } catch (error) {
      return { result: '', error: 'Ошибка конвертации' };
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    // только 0 и 1
    const filteredValue = value.replace(/[^01]/g, '');
    setBinaryInput(filteredValue);
  };

  useEffect(() => {
    if (binaryInput === '') {
      setDecimalResult('');
      setError('');
      return;
    }

    const conversion = convertToDecimal(binaryInput);
    setDecimalResult(conversion.result);
    setError(conversion.error);
  }, [binaryInput]);

  // конвертация в двоичный код 
  const formatBinary = (binaryStr) => {
    if (!binaryStr) return '';
    
    return binaryStr.replace(/(\d{4})/g, '$1 ').trim();
  };

  return (
    <div className="binary-to-decimal">
      <h2>Конвертер из двоичной в десятичную систему</h2>
      
      <div className="binary-input">
        <div className="input-group-bintodec">
          <label>Двоичное число:</label>
          <input
            type="text"
            value={binaryInput}
            onChange={handleInputChange}
            placeholder="Введите двоичное число (0 и 1)"
            maxLength="32"
            pattern="[01]*"
          />
          <div className="input-hint">
            Максимум 32 бита ({binaryInput.length}/32)
          </div>
        </div>
      </div>

      {(decimalResult !== '' || error) && (
        <div className={`conversion-result ${error ? 'error' : 'success'}`}>
          {error ? (
            <div className="error-message">{error}</div>
          ) : (
            <div className="result-content">
              <div className="binary-display">
                {formatBinary(binaryInput)}<sub>2</sub>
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
        <p>Введите двоичное число, содержащее только цифры 0 и 1</p>
        <p>Максимальная длина: 32 бита (максимальное значение: 4 294 967 295)</p>
      </div>

      {binaryInput && !error}
    </div>
  );
}

export default BinaryToDecimal;