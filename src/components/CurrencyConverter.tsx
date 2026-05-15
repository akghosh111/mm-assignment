import { useEffect, useState } from "react";

type CurrencyConverterProps = {
  total: number;
};

const CurrencyConverter = ({
  total,
}: CurrencyConverterProps) => {
  const [currency, setCurrency] = useState("USD");
  const [rate, setRate] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRate = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://api.frankfurter.dev/v1/latest?from=INR&to=${currency}`
        );

        const data = await response.json();
        setRate(data.rates[currency]);
      } catch {
        setError("Failed to fetch exchange rate");
      } finally {
        setLoading(false);
      }
    };

    fetchRate();
  }, [currency]);

  const convertedAmount = total * rate;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h3 className="text-[10px] uppercase tracking-widest font-black text-gray-400">Currency View</h3>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="text-xs font-bold bg-gray-50 px-2 py-1 rounded-lg border-none outline-none cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
          <option value="CAD">CAD</option>
        </select>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 flex flex-col gap-1 min-h-20 justify-center">
        {loading ? (
          <div className="flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-tight">Fetching rates...</p>
          </div>
        ) : error ? (
          <p className="text-xs font-medium text-red-400">{error}</p>
        ) : (
          <>
            <p className="text-xl font-black text-black">
              {currency} {convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] font-bold text-gray-400">
              1 INR = {rate.toFixed(4)} {currency}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default CurrencyConverter;
