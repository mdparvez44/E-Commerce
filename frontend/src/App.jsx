import { Routes, Route } from "react-router-dom";
import CreatePage from "./pages/CreatePage";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import { Box } from "@chakra-ui/react";

function App(){
  return(
    <Box minH={"100vh"}>
      {/* NAvBAR */}
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/create" element={<CreatePage />}/>
      </Routes>
    </Box>
  );
}

export default App;