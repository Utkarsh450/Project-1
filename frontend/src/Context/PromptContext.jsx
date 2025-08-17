import React, { useState } from 'react'
import { useEffect } from 'react';
// import { useEffect } from 'react';
import { createContext } from 'react'
export const PromptContextData = createContext();

const PromptContext = (props) => {
  const [Prompts, setPrompts] = useState([])

  useEffect(()=>{
   const stored = localStorage.getItem("Prompts")
   setPrompts(JSON.parse(stored));
  }, []);
  return (
    <PromptContextData.Provider value={[Prompts, setPrompts]}>{props.children}</PromptContextData.Provider>
  )
}

export default PromptContext