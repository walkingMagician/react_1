//import logo from '../logo.svg';
import './App.css';
import Header from './Header';
import Article from './Article';
import Footer from './Footer';
import Factorial from './Factorial';
import Power from './Power';
import BinaryConverter from './BinaryConverter';
import HexConverter from './HexConverter';
import BinaryToDecimal from './BinaryToDecimal';
import HexToDecimal from './HexToDecimal';

function App() {
  return (
    <div className="App">
      <Header />
      <Article title="процедурное програмирование на языке C++" content="Изучаем базовые конструкции языка C++" />
      <Article title="ООП на С++" content="Изучаем Объектно-ориентированное программирование на языке С++" />
      <Factorial />
      <Power />
      <BinaryConverter />
      <HexConverter />
      <BinaryToDecimal />
      <HexToDecimal />
      <Footer />
    </div>
  );
}

export default App;
