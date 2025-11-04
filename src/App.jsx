import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from './counterSlice';
import './App.css'; // Import CSS file

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="counter-container">
      <h1 className="title">Redux Counter Example</h1>
      <div className="counter-box">
        <h2 className="count">Count: {count}</h2>
        <div className="btn-group">
          <button className="btn increment" onClick={() => dispatch(increment())}>
            Increment
          </button>
          <button className="btn decrement" onClick={() => dispatch(decrement())}>
            Decrement
          </button>
          <button className="btn reset" onClick={() => dispatch(reset())}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
