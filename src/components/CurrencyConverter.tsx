import { useState, useEffect } from 'react';
import axios from 'axios';
import type { ExchangeRates } from '../types';

const CurrencyConverter = () => {
  const [amount, setAmount] = useState<string>('1');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('VND');
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates | null>(null);
  const [result, setResult] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const popularCurrencies = [
    'USD', 'EUR', 'GBP', 'JPY', 'CNY', 'VND', 'KRW', 'THB', 'SGD', 'MYR',
    'AUD', 'CAD', 'CHF', 'HKD', 'NZD', 'SEK', 'NOK', 'DKK', 'INR', 'RUB'
  ];

  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        setLoading(true);
        const response = await axios.get<ExchangeRates>(
          `https://open.er-api.com/v6/latest/${fromCurrency}`
        );
        setExchangeRates(response.data);
        setError('');
      } catch (err) {
        setError('Không thể tải dữ liệu tỉ giá. Vui lòng thử lại sau.');
        console.error('Error fetching exchange rates:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchExchangeRates();
  }, [fromCurrency]);

  useEffect(() => {
    if (exchangeRates && amount) {
      const numAmount = parseFloat(amount);
      if (!isNaN(numAmount) && exchangeRates.rates[toCurrency]) {
        const convertedAmount = numAmount * exchangeRates.rates[toCurrency];
        setResult(convertedAmount);
      }
    }
  }, [amount, toCurrency, exchangeRates]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div>
      <h2>Quy đổi Tiền tệ</h2>
      <div className="converter-container">
        {error && <div className="error">{error}</div>}
        
        <div className="converter-form">
          <div className="form-group">
            <label htmlFor="amount">Số tiền:</label>
            <input
              id="amount"
              type="text"
              value={amount}
              onChange={handleAmountChange}
              placeholder="Nhập số tiền"
            />
          </div>

          <div className="form-group">
            <label htmlFor="fromCurrency">Từ:</label>
            <select
              id="fromCurrency"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {popularCurrencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </div>

          <div style={{ textAlign: 'center', margin: '1rem 0' }}>
            <button
              className="back-button"
              onClick={handleSwapCurrencies}
              style={{ margin: 0 }}
            >
              Đổi
            </button>
          </div>

          <div className="form-group">
            <label htmlFor="toCurrency">Sang:</label>
            <select
              id="toCurrency"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {popularCurrencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">Đang tải tỉ giá...</div>
        ) : (
          exchangeRates && (
            <div className="result">
              {amount || '0'} {fromCurrency} = {result.toLocaleString('vi-VN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })} {toCurrency}
            </div>
          )
        )}

        {exchangeRates && (
          <p style={{ textAlign: 'center', color: '#7f8c8d', marginTop: '1rem', fontSize: '0.9rem' }}>
            Tỉ giá: 1 {fromCurrency} = {exchangeRates.rates[toCurrency]?.toLocaleString('vi-VN', {
              minimumFractionDigits: 4,
              maximumFractionDigits: 4
            })} {toCurrency}
          </p>
        )}
      </div>
    </div>
  );
};

export default CurrencyConverter;
