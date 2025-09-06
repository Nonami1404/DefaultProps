import './App.css';
import Section1 from './components/section1/section1';
import Props from './components/section2/section2';

function App() {
  return (
    <div>
      <Section1/>
      <Props name="Azam" surname="Jamshidiy" link="https://www.youtube.com/" age={16}/>
    </div>
  );
}

export default App;
