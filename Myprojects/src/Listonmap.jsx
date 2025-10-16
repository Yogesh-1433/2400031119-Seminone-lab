function Listonmap() {
    const cars = ['Ford','BMW','Audi','Rollce Royce'];
    return (
        <>
        <h1>My Cars:</h1>
        <u1>
            {cars.map((car) => <li> I have a {car}</li>)}
        </u1>
        </>
    );
}
export default Listonmap;
