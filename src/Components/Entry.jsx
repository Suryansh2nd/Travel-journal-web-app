import mountFujiImg from "../Images/Mount-fuji.jpg";
import locationIcon from "../Images/Location-Icon.png";

export default function Entry(props) {
  console.log(props);
  return (
    <article className="journalentry">
      <div className="main-image-container">
        <img 
        className="main-image" 
        src={props.img.src} 
        alt={props.img.alt} />

      </div>
      
      <div>
        <img 
        className="location-icon" src={locationIcon} alt="Location icon"/>

        <span>{props.country}</span>
        
        <a href={props.googleMapsUrl}>view on google maps</a>
        <h2>{props.title}</h2>
        <p>{props.date}</p>
        <p>{props.description}</p>
      </div>
    
    </article>
    
  );
}
