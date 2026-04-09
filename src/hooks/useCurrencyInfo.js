import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});
  useEffect(() => {
    fetch(
      `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`,
    )
      .then((res) => res.json()) // converting response into JSON
      .then((res) => setData(res[currency])); // holding data
  }, [currency]);
  return data;
}

export default useCurrencyInfo;
