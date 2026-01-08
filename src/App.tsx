import './App.css'
import Greeting from './components/Greeting';
import UserCard from './components/UserCard';
import Counter from './components/Counter';
import Header from './components/Header';
function App() {

  return (
    <>
      <Header />
      {/* create satu greeting component */}
      <Greeting name="Ahmad" age={20} />
      <UserCard>
        <h1>Hello</h1>
        <p>this is a paragraph</p>
      </UserCard>
      <Counter />
      <Header />
      <Header />
      <Counter />
    </>
  )
}

export default App
