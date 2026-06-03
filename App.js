import Routes from "./src/navigation/routes";
import { createTable } from "./src/database/database";

createTable();

export default function App() {
  return <Routes />;
}