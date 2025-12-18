import React, { useState, useEffect } from 'react';
import ConfirmDialog from './ConfirmDialog';

function BillSplitter() {
  const [checkAmount, setCheckAmount] = useState('');
  const [people, setPeople] = useState([
    { id: 1, name: '', sum: '' },
    { id: 2, name: '', sum: '' },
    { id: 3, name: '', sum: '' }
  ]);
  const [total, setTotal] = useState(0);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [nextId, setNextId] = useState(4);

  useEffect(() => {
    const sum = people.reduce((acc, person) => {
      const amount = parseFloat(person.sum) || 0;
      return acc + amount;
    }, 0);
    setTotal(sum);
  }, [people]);

  const handleCheckAmountChange = (e) => {
    const value = e.target.value;
    if (value === '' || !isNaN(value)) {
      setCheckAmount(value);
    }
  };

  const handlePersonChange = (id, field, value) => {
    if (field === 'sum' && value !== '' && isNaN(value)) {
      return;
    }

    setPeople(people.map(person =>
      person.id === id ? { ...person, [field]: value } : person
    ));
  };

  const addPerson = () => {
    setPeople([...people, { id: nextId, name: '', sum: '' }]);
    setNextId(nextId + 1);
  };

  const handleClear = () => {
    setShowConfirmDialog(true);
  };

  const confirmClear = () => {
    setCheckAmount('');
    setPeople([
      { id: 1, name: '', sum: '' },
      { id: 2, name: '', sum: '' },
      { id: 3, name: '', sum: '' }
    ]);
    setNextId(4);
    setShowConfirmDialog(false);
  };

  const cancelClear = () => {
    setShowConfirmDialog(false);
  };

  const checkAmountValue = parseFloat(checkAmount) || 0;
  const progressPercentage = checkAmountValue > 0 ? Math.min((total / checkAmountValue) * 100, 100) : 0;
  const remaining = checkAmountValue - total;
  const isOverBudget = total > checkAmountValue && checkAmountValue > 0;
  const isComplete = total === checkAmountValue && checkAmountValue > 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-12" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
          Check, please!
        </h1>

        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="check-amount" className="text-3xl font-semibold text-gray-900">
              Check
            </label>
            <input
              id="check-amount"
              type="text"
              inputMode="decimal"
              value={checkAmount}
              onChange={handleCheckAmountChange}
              placeholder="$100"
              className="w-64 px-6 py-4 text-2xl text-right bg-white border-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all"
              aria-label="Total check amount"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-3xl font-semibold text-gray-900">
              Total
            </span>
            <span className="text-3xl font-semibold text-gray-900" aria-label="Total of all individual amounts">
              ${total.toFixed(0)}
            </span>
          </div>

          {checkAmountValue > 0 && (
            <div className="py-2">
              <div className="w-full bg-gray-300 rounded-full h-1.5 overflow-hidden mb-2">
                <div
                  className={`h-full transition-all duration-300 ${
                    isOverBudget
                      ? 'bg-red-500'
                      : 'bg-green-500'
                  }`}
                  style={{ width: `${progressPercentage}%` }}
                  role="progressbar"
                  aria-valuenow={progressPercentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${progressPercentage.toFixed(1)}% of check amount allocated`}
                />
              </div>
              {isOverBudget ? (
                <p className="text-base text-red-500">
                  Over budget by ${(total - checkAmountValue).toFixed(2)}
                </p>
              ) : remaining > 0 ? (
                <p className="text-base text-green-500">
                  ${remaining.toFixed(2)} remaining
                </p>
              ) : isComplete ? (
                <p className="text-base text-green-500">
                  Complete!
                </p>
              ) : null}
            </div>
          )}

          <div className="space-y-4 mt-12">
            {people.map((person, index) => (
              <div key={person.id} className="flex items-center gap-4">
                <input
                  id={`name-${person.id}`}
                  type="text"
                  value={person.name}
                  onChange={(e) => handlePersonChange(person.id, 'name', e.target.value)}
                  placeholder="Name"
                  className="flex-1 px-6 py-4 text-xl bg-white border-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all placeholder:text-gray-400"
                  aria-label={`Name for person ${index + 1}`}
                />
                <input
                  id={`sum-${person.id}`}
                  type="text"
                  inputMode="decimal"
                  value={person.sum}
                  onChange={(e) => handlePersonChange(person.id, 'sum', e.target.value)}
                  placeholder="$0"
                  className="w-32 px-6 py-4 text-xl text-right bg-white border-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all placeholder:text-gray-400"
                  aria-label={`Amount for person ${index + 1}`}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-16 pb-8">
            <button
              onClick={handleClear}
              className="flex items-center gap-2 text-red-500 text-xl font-semibold hover:text-red-600 transition-colors focus:outline-none"
              aria-label="Clear all inputs"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear
            </button>
          </div>
        </div>
      </div>

      {showConfirmDialog && (
        <ConfirmDialog
          message="Are you sure you want to clear all inputs?"
          onConfirm={confirmClear}
          onCancel={cancelClear}
        />
      )}
    </div>
  );
}

export default BillSplitter;
