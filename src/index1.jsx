export default function index1(){
    const hour = new Date().getHours() % 12;
    const timeOfDay = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "night";

    return (
        <h1>Good {timeOfDay}</h1>
    )
}