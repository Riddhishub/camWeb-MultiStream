import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PhoneCamera from './components/PhoneCamera';
import WebReceiver from './components/WebReceiver';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Sender page at root URL */}
        <Route path="/" element={<PhoneCamera />} />

        {/* Receiver page stays at /receiver */}
        <Route path="/receiver" element={<WebReceiver />} />

        {/* Optional: redirect old /sender to root */}
        <Route path="/sender" element={<PhoneCamera />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;