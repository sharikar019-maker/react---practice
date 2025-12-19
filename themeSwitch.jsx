import React,{useState} from 'react'

const App = () => {
  const [theme , SetTheme]=useState("light")
  const switchTheme = () =>{
    if (theme ==="light"){
      SetTheme("dark")
    }else{
      SetTheme("light")
    }
  }
  return (
    <div
      style = {{
        height: "50vh",
        backgroundColor: theme ==="light" ? "white" : "#222" ,
        color: theme ==="light" ? "black" : "white",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        flexDirection:"coloum",

      }}
      >
      <h1>Theme</h1>
      <button onClick = {switchTheme}>Switch Theme</button>
    </div>
  )
}

export default App
