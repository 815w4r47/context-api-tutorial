import React from "react";
import "./App.css";
import ComponentC from "./components/ComponentC";

export const UserContext = React.createContext();
export const ChannelContext = React.createContext();

function App() {
  return (
    <>
      <UserContext.Provider value={"Biswaraj"}>
        <ChannelContext.Provider value={"TurboCoding"}>
          <ComponentC />
        </ChannelContext.Provider>
      </UserContext.Provider>
    </>
  );
}

export default App;
