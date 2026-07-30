import Header from './components/Header/Header';
import STLViewer from './components/STLViewer/STLViewer';
import Ring from './components/Ring/Ring';
import History from './components/History/History';
import About from './components/About/About';

import './main.css';
import Specifications from './components/Specifications/Specifications';

function App() {
  return (
    <div className="App">
      <About />
      <Header />
      <Ring />
      <Specifications />
      <History />
    </div>
  );
}

export default App;
