import React, { useEffect, useState } from "react";

export const useFetch = (url) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [random , setRandom] = useState(null)
  const fetchData = async () => {

    const randomId = Math.floor(Math.random() * (500 - 101 + 1)) + 101;

    try {
      setLoading(true);
      const res = await fetch(url);
      const resData = await res.json();
      setLoading(false);
      setData(resData);
      setRandom(randomId)
    } catch (error) {
      setError(error.message || "Somthing went wrong");
    }
  };
  useEffect(() => {
    fetchData();  //This is warnning not error 
  }, []);

  return {loading, data, error, random};
};
