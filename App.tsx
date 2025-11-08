
import React, { useState, useEffect } from 'react';
// Fix: Import OperationType as a value, not just a type, as it's an enum used at runtime.
import { OperationType, type User, type CalculationNodeData } from './types';
import Header from './components/Header';
import AuthForm from './components/AuthForm';
import NewPostForm from './components/NewPostForm';
import CalculationNode from './components/CalculationNode';

// --- MOCK DATA AND API ---
const initialUsers: User[] = [
  { id: 'user-1', username: 'Alex' },
  { id: 'user-2', username: 'George' },
  { id: 'user-3', username: 'Masha' },
];

const initialCalculations: CalculationNodeData[] = [
  {
    id: 'root-1',
    userId: 'user-1',
    parentId: null,
    operation: null,
    operand: 100,
    parentResult: 0,
    result: 100,
    timestamp: new Date('2024-01-01T10:00:00Z').getTime(),
    children: [
      {
        id: 'child-1.1',
        userId: 'user-2',
        parentId: 'root-1',
        operation: OperationType.ADD,
        operand: 50,
        parentResult: 100,
        result: 150,
        timestamp: new Date('2024-01-01T11:00:00Z').getTime(),
        children: [
            {
                id: 'child-1.1.1',
                userId: 'user-3',
                parentId: 'child-1.1',
                operation: OperationType.MULTIPLY,
                operand: 2,
                parentResult: 150,
                result: 300,
                timestamp: new Date('2024-01-01T12:00:00Z').getTime(),
                children: [],
            }
        ],
      },
      {
        id: 'child-1.2',
        userId: 'user-3',
        parentId: 'root-1',
        operation: OperationType.SUBTRACT,
        operand: 25,
        parentResult: 100,
        result: 75,
        timestamp: new Date('2024-01-01T11:30:00Z').getTime(),
        children: [],
      },
    ],
  },
  {
    id: 'root-2',
    userId: 'user-2',
    parentId: null,
    operation: null,
    operand: 2048,
    parentResult: 0,
    result: 2048,
    timestamp: new Date('2024-01-02T14:00:00Z').getTime(),
    children: [],
  },
];

const App: React.FC = () => {
  const [users, setUsers] = useState<Map<string, User>>(new Map());
  const [calculationTrees, setCalculationTrees] = useState<CalculationNodeData[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Simulate fetching initial data
    const usersMap = new Map(initialUsers.map(u => [u.id, u]));
    setUsers(usersMap);
    setCalculationTrees(initialCalculations);
  }, []);

  const handleLogin = (username: string) => {
    // In a real app, this would be an API call.
    // Here we find or create a user for simulation purposes.
    let user = [...users.values()].find(u => u.username.toLowerCase() === username.toLowerCase());
    if (!user) {
      alert("User not found. Please register first.");
      return;
    }
    setCurrentUser(user);
  };

  const handleRegister = (username: string) => {
    if ([...users.values()].some(u => u.username.toLowerCase() === username.toLowerCase())) {
        alert("Username already exists. Please choose another or log in.");
        return;
    }
    const newUser: User = { id: `user-${crypto.randomUUID()}`, username };
    setUsers(new Map(users).set(newUser.id, newUser));
    setCurrentUser(newUser);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleNewPost = (startNumber: number) => {
    if (!currentUser) return;
    const newPost: CalculationNodeData = {
      id: `root-${crypto.randomUUID()}`,
      userId: currentUser.id,
      parentId: null,
      operation: null,
      operand: startNumber,
      parentResult: 0,
      result: startNumber,
      timestamp: Date.now(),
      children: [],
    };
    setCalculationTrees([newPost, ...calculationTrees]);
  };
  
  const handleReply = (parentId: string, parentResult: number, operation: OperationType, operand: number) => {
      if (!currentUser) return;

      let result: number;
      switch (operation) {
          case OperationType.ADD:
              result = parentResult + operand;
              break;
          case OperationType.SUBTRACT:
              result = parentResult - operand;
              break;
          case OperationType.MULTIPLY:
              result = parentResult * operand;
              break;
          case OperationType.DIVIDE:
              result = parentResult / operand;
              break;
          default:
              return;
      }

      const newReply: CalculationNodeData = {
          id: `child-${crypto.randomUUID()}`,
          userId: currentUser.id,
          parentId,
          operation,
          operand,
          parentResult,
          result,
          timestamp: Date.now(),
          children: [],
      };

      const addReplyToTree = (nodes: CalculationNodeData[]): CalculationNodeData[] => {
          return nodes.map(node => {
              if (node.id === parentId) {
                  return { ...node, children: [...node.children, newReply] };
              }
              if (node.children.length > 0) {
                  return { ...node, children: addReplyToTree(node.children) };
              }
              return node;
          });
      };
      
      setCalculationTrees(addReplyToTree(calculationTrees));
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      <main className="p-4 sm:p-8">
        {!currentUser ? (
          <AuthForm onLogin={handleLogin} onRegister={handleRegister} />
        ) : (
          <NewPostForm onNewPost={handleNewPost} />
        )}
        
        <div className="container mx-auto mt-8">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6 border-b-2 border-gray-200 dark:border-gray-700 pb-2">
                Discussions
            </h2>
            {calculationTrees.length > 0 ? (
                 calculationTrees.map(tree => (
                    <div key={tree.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg mb-8">
                        <CalculationNode 
                            node={tree} 
                            users={users} 
                            onReply={handleReply} 
                            currentUser={currentUser}
                        />
                    </div>
                ))
            ) : (
                <div className="text-center text-gray-500 dark:text-gray-400 py-10">
                    <p>No discussions yet. Log in and start one!</p>
                </div>
            )}
        </div>
      </main>
    </div>
  );
};

export default App;