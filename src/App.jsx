import React from 'react'
import {useSelector,useDispatch} from 'react-redux'
import { increment,decrement } from './Redux/counterSlice';

function App() {
  const count = useSelector((state)=> state.counter.value);
  const dispatch = useDispatch()
  return (
    <div className='w-100 mx-auto mt-32'>
      <h1 className='text-xl font-bold mb-2'>Here is counter value and its tarts from:{count}</h1>
      <button className='bg-black rounded-xl text-white' onClick={()=>dispatch(increment())}>Increment</button>
      <button className='bg-black rounded-xl text-white'>Decrement</button>
    </div>
  )
}

export default App;
