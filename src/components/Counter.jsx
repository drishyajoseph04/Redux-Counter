
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment ,decrement,reset, incrementByAmount} from "../redux/counterSlice";
function Counter() {
    const [amount,setAmount]=useState(0)
    const {count}=useSelector(state=>state.counterReducer);
    const dispatch =useDispatch()

    const handleIncrementAmount=()=>
    {
        if(amount){
            dispatch(incrementByAmount(amount))
        }else{
            alert("please enter valid amount")
        }
    }


  return (
    <div className="d-flex flex-column align-items-center bg-dark  text-light justify-content-center vh-100">

      <div className="border rounded p-5 text-center " style={{ widht: "400px" }}>

        <h1 className="mb-4 text-light">Counter App</h1>

        {/* Counter Number */}
        <div className="display-1 fw-bold mb-4">{count}</div>

        {/* Button */}
        <div className="d-flex justify-content-center gap-3 mb-4">
          <button onClick={()=>dispatch(increment())} className="btn btn-success">Increment</button>
                    <button onClick={()=>dispatch(reset())} className="btn btn-success">reset</button>

                    <button onClick={()=>dispatch(decrement())} className="btn btn-success">decrement</button>

        </div>

        {/* input + increment by amount */}
        <div className="input-group">
          <input onChange={e=>setAmount(e.target.value)}
            type="number"
            className="form-control w-50 me-4"
            placeholder="Enter amount..."
          />
          <button onClick={handleIncrementAmount} className="btn btn-primary">
            Increment by Amount
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;