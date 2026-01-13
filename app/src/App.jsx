import { useState } from 'react'

import './App.css'

const frameworks = [
    {id: 1, name: 'React'},
    {id: 2, name: 'Vue'}
];

function Spinner() {
  return <div>Загрузка...</div>;
}

function Content() {
  return <div>Контент загружен!</div>;
}
function App() {
  //const[count, setCount] = useState(0);
  //return (
  //  <div>
  //    <button onClick={() => setCount(count - 1)}>-</button>
  //    <button onClick={() => setCount(count - 1)}>+</button>
  //    <span>{count}</span>
  //  </div>
  //)

  //return (
  //  <ul>
  //    {frameworks.map(item => (<li key={item.id}>{item.name}</li>))}
  //  </ul>
  // );

const [isLoading, setIsLoading] = useState(true);

  const[click, setClick] = useState(0);
  return (
    <div>
      <button onClick={() => setClick(click + 1)}>+</button>
      <button onClick={() => setClick(click - 1)}>-</button>
      <span>{click}</span>


      <ul>
        {frameworks.map(item => (<li key={item.id}>{item.name}</li>))}
      </ul>

      <div>

        {/* Кнопка для переключения загрузки */}
        <button onClick={() => setIsLoading(!isLoading)}>
          {isLoading ? 'Остановить загрузку' : 'Запустить загрузку'}
        </button>
  
        <hr />
  
      {/* Вариант 1: тернарный оператор */}
      <h2>Тернарный оператор:</h2>
      {isLoading ? <Spinner /> : <Content />}
  
      <hr />
  
      {/* Вариант 2: логический оператор && */}
      <h2>Логический оператор &&:</h2>
      {isLoading && <Spinner />}
      {!isLoading && <Content />}

    </div>

  </div>
  );
  
}

export default App
