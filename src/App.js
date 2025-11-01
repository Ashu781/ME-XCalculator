import React,{useState,useEffect} from "react";
import Grid from '@mui/material/Grid';
import { evaluate } from "mathjs";

function App() {

  let [display, setDisplay] = useState(false);
  let [input, setInput] = useState('');
  let [output, setOutput] = useState(0);

  let eventHandler = (e) => {
    
    if(e.target.value === 'C'){
      setInput('');
      setDisplay(false);
      setOutput(0);
    }


    else if(e.target.value === '='){
      
      if(input === ''){
        setOutput('Error');
        setDisplay(true);
      }
      else{
       try {
           const result = evaluate(input);
           setOutput(result);
           setDisplay(true);
        } 
       catch (err) {
           console.log("Invalid Expression");
        }}
      }


    else
      setInput(input+e.target.value)
  }

  return (
  <>
  <div style={{width:"400px",height:"420px",margin:"200px auto",border:"1px solid"}}>
     <h1 style={{textAlign:"center"}}>React Calculator</h1>
     <input type="text" value={input} readOnly style={{width:"150px",margin:"0px auto 15px auto",display:"block"}}/>
     {display && <div style={{textAlign:"center",marginBottom:"5px",color:"grey",fontSize:"20px"}}>{output}</div>}
      <Grid container spacing={2} sx={{width:"300px",margin:"10px auto"}}>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'7'}>7</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'8'}>8</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'9'}>9</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'+'}>+</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'4'}>4</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'5'}>5</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'6'}>6</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'-'}>-</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'1'}>1</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'2'}>2</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'3'}>3</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'*'}>*</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'C'}>C</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'0'}>0</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'='}>=</button></Grid>
        <Grid size={3} style={{textAlign:"center",border:"1.5px solid",borderRadius:"5px",overflow:"hidden"}}><button style={{width:"100%",height:"50px"}} onClick={eventHandler} value={'/'}>/</button></Grid>
      </Grid>
  </div>
  </>
  );
}

export default App;
