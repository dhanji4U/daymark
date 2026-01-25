import "./index.css";
import { AppRouter } from "./routes";
import { Toaster } from "@daymark/ui";

function App() {

  return (
    <>
      <AppRouter />
      <Toaster />
    </>
  );
}

export default App;
