import CoffeeCard from './CoffeeCard';

function CoffeeList({ list }) {
    return (
      <div className="coffee-list">
        {list.map(
          (coffee) => (
              <CoffeeCard key={coffee.id} nazwa={coffee.nazwa} typ={coffee.typ} opis={coffee.opis} nowosc={coffee.nowosc}/>
          )
        )}
        </div>
    )
}

export default CoffeeList