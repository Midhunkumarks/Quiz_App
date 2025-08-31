import react, { useRef, useState } from 'react';
import './Quiz.css'
import {data} from'../../assets/data';
const Quiz=()=>{
    let[index,setindex]=useState(0);
    const[lock,setlock]=useState(false);
    let opt1=useRef(null);
    let opt2=useRef(null);
    let opt3=useRef(null);
    let opt4=useRef(null);
    let[result,setResult]=useState(false);
 let opt_array=[opt1,opt2,opt3,opt4];
 let [score,setscore]=useState(0);
    const checkans=(e,ans)=>{
        if(lock===false){
        if(data[index].ans===ans){
            e.target.classList.add("correct");
            setlock(true);
            setscore(prev=>prev+1);
        }
        else{
            e.target.classList.add("wrong");
          setlock(true);
             opt_array[data[index].ans-1].current.classList.add("correct");
        }
    }
    }

    const next=()=>{
        if(lock===true){
            if(index===data.length-1){
               setResult(true);
               return 0;
            }
            setindex(++index);
            setlock(false);
            opt_array.map((option)=>{
                option.current.classList.remove("wrong");
                option.current.classList.remove("correct");
                return null;

            })
        }
    }
const reset=()=>{
    setindex(0);
    setscore(0);
    setlock(false);
    setResult(false);
}
    return(
        <div className='container'>
            <h1>Quiz App</h1>
            <hr />
            {result?<></> :<>
            <h2>{index+1}.{data[index].question}</h2>
            <ul>
                <li ref={opt1} onClick={(e)=>{checkans(e,1)}}>{data[index].option1}</li>
                <li ref={opt2} onClick={(e)=>{checkans(e,2)}}>{data[index].option2}</li>
                <li ref={opt3} onClick={(e)=>{checkans(e,3)}}>{data[index].option3}</li>
                <li ref={opt4} onClick={(e)=>{checkans(e,4)}}>{data[index].option4}</li>
            </ul>
            <button onClick={next}>Next</button>
           <div className="index">
            {index+1} of {data.length} questionns
           </div>
           </>}
           {result ? <><h2>Your Score {score} out of {data.length}</h2>
           <button onClick={reset}>Reset</button></> :<></>}
           
        </div>
    )
}
export default Quiz;