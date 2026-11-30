"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("A");
  const [b, setB] = useState("B");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const fetchCalculation = async () => {
    const data = await client.fetchCalculation(a, b, operation);
    if (data.error) {
      setErrorMessage(data.error);
      setResult("");
    } else {
      setErrorMessage("");
      let operator = "";
      switch (data.operation) {
        case "add":
          operator = "+";
          break;
        case "subtract":
          operator = "-";
          break;
        case "multiply":
          operator = "*";
          break;
        case "divide":
          operator = "/";
          break;
      }
      setResult(`${data.a} ${operator} ${data.b} = ${data.result}`);
    }
  };

  useEffect(() => {
    fetchCalculation();
  }, [operation]);
  return (
    <div>
      <h4>Calculator Web API</h4>
      <input className="rounded border" value={a} onChange={(e) => setA(e.target.value)} />
      <input className="rounded border" value={b} onChange={(e) => setB(e.target.value)} />
      <select value={operation} onChange={(e) => setOperation(e.target.value)}>
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="multiply">*</option>
        <option value="divide">/</option>
      </select>
      <button className="rounded bg-blue-600 text-white" onClick={fetchCalculation}>
        Calculate
      </button>
      <input className="rounded border" value={result} readOnly />
      {errorMessage && <p className="text-red-800">{errorMessage}</p>}
    </div>
  );
}