import { Container } from 'react-bootstrap'
import MyNav from './components/MyNav'
import MyFooter from './components/MyFooter'
import Welcome from './components/Welcome'
import BookList from './components/BookList'
import fantasy from './data/fantasy.json'
import Contare from "./components/contatore";
import Fuoco from "./components/ueseref";

const App = () => (
  <>
    <MyNav />
    <Container as="main">
      <Welcome />
      <Contare/>
      <Fuoco/>
      <BookList books={fantasy} />
    </Container>
    <MyFooter />
  </>
)

export default App
