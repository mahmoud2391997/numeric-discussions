
import React, { useState } from 'react';
import { OperationType } from '../types';
import { PlusIcon, MinusIcon, MultiplyIcon, DivideIcon } from './icons';

interface ReplyFormProps {
  onSubmit: (operation: OperationType, operand: number) => void;
  onCancel: () => void;
}

// Fix: Changed JSX.Element to React.ReactElement to resolve namespace issue.
const operationIcons: Record<OperationType, React.ReactElement> = {
  [OperationType.ADD]: <PlusIcon className="w-5 h-5" />,
  [OperationType.SUBTRACT]: <MinusIcon className="w-5 h-5" />,
  [OperationType.MULTIPLY]: <MultiplyIcon className="w-5 h-5" />,
  [OperationType.DIVIDE]: <DivideIcon className="w-5 h-5" />,
};

const ReplyForm: React.FC<ReplyFormProps> = ({ onSubmit, onCancel }) => {
  const [operation, setOperation] = useState<OperationType>(OperationType.ADD);
  const [operand, setOperand] = useState('');
  const [operandError, setOperandError] = useState('');

  const validate = () => {
    const num = parseFloat(operand);
    if (isNaN(num)) {
      setOperandError('Please enter a valid number.');
      return false;
    }
    if (operation === OperationType.DIVIDE && num === 0) {
      setOperandError('Cannot divide by zero.');
      return false;
    }
    setOperandError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(operation, parseFloat(operand));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        {(Object.values(OperationType) as OperationType[]).map((op) => (
          <button
            key={op}
            type="button"
            onClick={() => setOperation(op)}
            className={`p-2 rounded-full transition-colors duration-200 ${
              operation === op
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
            }`}
          >
            {operationIcons[op]}
          </button>
        ))}
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={operand}
            onChange={(e) => setOperand(e.target.value)}
            placeholder="Your number"
            className="flex-grow w-full px-3 py-2 border rounded-md dark:bg-gray-600 dark:border-gray-500 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
            Submit
          </button>
          <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">
            Cancel
          </button>
        </div>
        {operandError && <p className="text-red-500 text-sm mt-1">{operandError}</p>}
      </div>
    </form>
  );
};

export default ReplyForm;
