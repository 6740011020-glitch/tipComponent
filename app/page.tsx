"use client";
import { useState } from "react";



interface BillInputProps {
  value: number;
  onBillChange: (val: number) => void;
}

const BillInput = ({ value, onBillChange }: BillInputProps) => (
  <div>
    <label className="block text-base md:text-lg font-bold mb-2 text-gray-700">
      1. ใส่จำนวนเงิน (Bill)
    </label>
    <input
      type="number"
      placeholder="กรอกจำนวนเงิน"
      className="text-black border-2 border-gray-300 p-3 w-full text-lg md:text-xl rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
      value={value === 0 ? "" : value}
      onChange={(e) => onBillChange(Number(e.target.value))}
    />
  </div>
);


interface PeopleInputProps {
  value: number;
  onChange: (val: number) => void;
}

const PeopleInput = ({ value, onChange }: PeopleInputProps) => (
  <div className="mt-4">
    <div className="flex items-center gap-2 mb-2">
      <input type="checkbox" checked={true} readOnly className="w-5 h-5 accent-blue-600" />
      <label className="text-base md:text-lg font-bold text-gray-700">Split the bill</label>
    </div>
    <label className="block text-sm font-semibold text-gray-500 mb-1">Number of People</label>
    <input
      type="number"
      min="1"
      className="text-black border-2 border-gray-100 bg-gray-50 p-3 w-full text-lg rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
      value={value}
      onChange={(e) => onChange(Math.max(1, Number(e.target.value)))}
    />
  </div>
);

interface TipSelectorProps {
  currentTip: number;
  onSelectTip: (val: number) => void;
}

const TipSelector = ({ currentTip, onSelectTip }: TipSelectorProps) => {
  const options: number[] = [5, 10, 15, 20];
  return (
    <div>
      <label className="block text-base md:text-lg font-bold mb-2 text-gray-700">
        2. เลือก % Tip <span className="text-blue-500">({currentTip}%)</span>
      </label>
      <div className="flex gap-3">
        {options.map((val) => (
          <button
            key={val}
            onClick={() => onSelectTip(val)}
            className={`flex-1 py-3 text-lg font-bold rounded-lg transition-all ${
              currentTip === val ? "bg-blue-600 text-white shadow-md scale-105" : "bg-blue-100 text-blue-600 hover:bg-blue-200"
            }`}
          >
            {val}%
          </button>
        ))}
      </div>
    </div>
  );
};

interface DisplayResultProps {
  label: string;
  amount: number;
  colorClass: string;
  subLabel?: string;
}

const DisplayResult = ({ label, amount, colorClass, subLabel }: DisplayResultProps) => (
  <div className="flex justify-between items-center">
    <div>
      <span className="text-lg md:text-xl font-bold text-gray-600 block">{label}</span>
      {subLabel && <span className="text-xs text-gray-400">{subLabel}</span>}
    </div>
    <div className="bg-white px-4 py-2 md:px-6 md:py-3 rounded-lg border border-gray-300 min-w-[120px] text-right">
      <span className={`text-xl md:text-2xl font-bold ${colorClass}`}>
        {amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </span>
    </div>
  </div>
);



export default function Home() {
  const [bill, setBill] = useState<number>(0);
  const [tip, setTip] = useState<number>(0);
  const [people, setPeople] = useState<number>(1);
  const [result, setResult] = useState({ tipAmount: 0, total: 0, perPerson: 0 });

  const calculateTip = () => {
    const calculatedTip = (bill * tip) / 100;
    const totalAmount = bill + calculatedTip;
    setResult({
      tipAmount: calculatedTip,
      total: totalAmount,
      perPerson: totalAmount / (people || 1),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 flex justify-center items-start">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg w-full max-w-4xl border border-gray-100">
        <h1 className="text-2xl md:text-3xl font-bold text-blue-600 mb-8">Tip Calculator 💰</h1>
        
        <div className="flex flex-col md:flex-row gap-10">
          
          <div className="w-full md:w-1/2 flex flex-col gap-6">
            <BillInput value={bill} onBillChange={setBill} />
            <TipSelector currentTip={tip} onSelectTip={setTip} />
            
            
            <PeopleInput value={people} onChange={setPeople} />

            <button 
              onClick={calculateTip} 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg text-xl shadow-sm active:scale-95 transition-all mt-2"
            >
              Calculate
            </button>
          </div>

         
          <div className="w-full md:w-1/2 bg-gray-100 p-6 rounded-xl border border-gray-200 flex flex-col justify-center gap-5">
            <DisplayResult label="Tip Total" amount={result.tipAmount} colorClass="text-blue-600" />
            <hr className="border-gray-300" />
            <DisplayResult label="Bill Total" amount={result.total} colorClass="text-gray-700" />
            <hr className="border-gray-300" />
            <DisplayResult 
              label="Per Person" 
              amount={result.perPerson} 
              colorClass="text-green-600" 
              subLabel="(Total / People)"
            />
          </div>
        </div>
      </div>
    </div>
  );
}