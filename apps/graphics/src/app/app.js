import React, { useState } from 'react';
import InputAreaContext from './context/InputAreaContext';
import InputSection from './views/InputSection';

export function App(props) {
  const [userInput, setInput] = useState(props.task);

  return (
    <InputAreaContext.Provider value={{userInput, setInput}}>
      <InputSection></InputSection>
    </InputAreaContext.Provider>
  );
}
export default App;
