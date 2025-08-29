import React from "react";
import Routes from "./Routes";
import { EmployeeProvider } from "./context/EmployeeContext";

function App() {
  return (
    <EmployeeProvider>
      <Routes />
    </EmployeeProvider>
  );
}

export default App;
