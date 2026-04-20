import Button from './components/Button';
import {useState} from 'react';
import Greeting from './components/Greeting';

function App() {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([
    {id: 1, name: 'Ali', age: 22},
    {
      id: 2,
      name: 'Ahmad',
      age: 24,
    },
    {
      id: 3,
      name: 'Sara',
      age: 26,
    },
  ]);

  const handleIncrease = () => {
    setCount(count + 1);
  };

  const handleDecrease = () => {
    setCount(count - 1);
  };

  const name = 'Nazish';

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-300'>
      <h1 className='text-3xl font-bold mb-2'>Hello {name}</h1>

      <p className='mb-4 text-gray-600'>Welcome to React</p>

      <Button text='Increase' onClick={handleIncrease} />

      <h1 className='text-4xl font-bold my-4'>{count}</h1>

      <div className='flex gap-4'>
        <button
          onClick={handleIncrease}
          className='bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600'
        >
          +
        </button>

        <button
          onClick={handleDecrease}
          disabled={count === 0}
          className={`px-4 py-2 rounded-lg text-white 
    ${count === 0 ? 'bg-gray-400' : 'bg-red-500 hover:bg-red-600'}`}
        >
          -
        </button>
      </div>

      <div className='mt-6'>
        <Greeting name='Ali' age={22} />
      </div>
      <div className='mt-6'>
        <h2 className='text-xl font-bold mb-2'>Users List</h2>
        {users.map((user) => (
          <div key={user.id} className='bg-white p-3 rounded-lg mb-2 shadow'>
            <p>Name:{user.name}</p>
            <p>age:{user.age}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
