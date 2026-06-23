import { useState } from "react";

function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <>
      <button onClick={() => setIsOn(!isOn)}>{isOn ? "On" : "off"}</button>
    </>
  );
}

export default Toggle;
