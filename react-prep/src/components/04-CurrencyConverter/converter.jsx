import { useEffect, useState } from "react";

const Converter = () => {
  const [data, setData] = useState(null);
  const [val, setVal] = useState(1);
  const [isSwap, setIsSwap] = useState(false);

  useEffect(() => {
    const fetchData = async (currency) => {
      try {
        const res = await fetch(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
        );
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData("usd");
  }, []);

  if (!data) return <p className="text-center mt-10 text-lg">Loading...</p>;

  const rate = data.usd.inr;

  return (
    <div className=" flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">

          💱4-Currency Converter
        </h1>

        <input
          type="number"
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-700"
          placeholder="Enter amount"
        />

        <p className="text-lg font-medium text-gray-700 mb-4">
          {isSwap
            ? `USD: ${val} → INR: ${(val * rate).toFixed(2)}`
            : `INR: ${val} → USD: ${(val / rate).toFixed(2)}`}
        </p>

        <button
          onClick={() => setIsSwap((prev) => !prev)}
          className="w-full py-2 px-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg shadow-md hover:from-indigo-500 hover:to-blue-500 transition-all duration-200"
        >
          🔄 Swap
        </button>
      </div>
    </div>
  );
};

export default Converter;
