import './App.css'
import CoffeeCard from './CoffeeCard';
import CoffeeList from './CoffeeList';

function App() {

  const coffeeData = [
    {
      id: 1,
      nazwa: 'Espresso',
      typ: 'espresso',
      opis: 'Mała, mocna kawa o intensywnym smaku.',
      nowosc: false,
    },
    {
      id: 2,
      nazwa: 'Cappuccino',
      typ: 'cappuccino',
      opis: 'To kawa zbalansowana – łączy espresso, mleko i mleczną piankę.',
      nowosc: false,
    },
    {
      id: 3,
      nazwa: 'Latte',
      typ: 'latte',
      opis: 'Bardziej mleczna wersja cappuccino.',
      nowosc: true,
    },
    {
      id: 4,
      nazwa: 'Americano',
      typ: 'americano',
      opis: 'Espresso rozcieńczone gorącą wodą – dla tych, którzy wolą słabszą kawę.',
      nowosc: false,
    },
    {
      id: 5,
      nazwa: 'Flat White',
      typ: 'flat White',
      opis: 'Kawa pochodząca z Australii lub Nowej Zelandii.',
      nowosc: false,
    },

  ];

  return (
    <>
      <h1>Menu Kaw</h1>
      
      <div className='coffee-list'>
        {coffeeData.map(
          (coffee) => (
              <CoffeeCard key={coffee.id} nazwa={coffee.nazwa} typ={coffee.typ} opis={coffee.opis} nowosc={coffee.nowosc}/>
          )
        )}
      </div>
    </>
  )
}
export default App