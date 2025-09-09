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

  if (!data) return <p>Loading...</p>;

  const rate = data.usd.inr;

  return (
    <div>
      <h1>Currency Converter</h1>
      <input
        type="number"
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        className="bg-blue-500 p-0.5 m-1"
        placeholder="Enter the value"
      />
      <p>
        {isSwap
          ? `USD: ${val}, INR: ${(val * rate)}`
          : `INR: ${val}, USD: ${(val / rate)}`}
      </p>
      <button onClick={() => setIsSwap((prev) => !prev)}>Swap</button>
    </div>
  );
};

export default Converter;
