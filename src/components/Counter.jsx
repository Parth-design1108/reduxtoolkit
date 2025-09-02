import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from '../features/countSlice'
import '../App.css'
import "./counter.css"

function Counter() {
  const counting = useSelector((state) => state.counter.count)
  const dispatch = useDispatch()

  const handleIncrement = () => {
    dispatch(increment())
  }

  const handleDecrement = () => {
    dispatch(decrement())
  }

  return (
    <div id="counter-box">
      <h1>Count: {counting}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default Counter
