import React, { useRef } from "react";

function App() {
  const inputRef = useRef(null);

  return (
    <div>
      <button
        className="border-2 rounded-2xl p-10"
        onClick={() => {
          inputRef.current.type = "checkbox";
        }}
      >
        Focus
      </button>
      <div>
        <input 
          ref={inputRef}
          type="text"
          placeholder="Name... Ref"
          className="p-10 m-10 border-2"
        />
      </div>
    </div>
  );
}
export default App;
