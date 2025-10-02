function CoffeeCard({nazwa , typ, opis, nowosc}) {
    return (
        <div className="coffee-card">
            <h2>Nazwa: {nazwa}</h2>
            <h3>Typ: {typ}</h3>
            <p>{opis}</p>
            <p>Nowość?: {nowosc}</p>
        </div>
    );
}

export default CoffeeCard;