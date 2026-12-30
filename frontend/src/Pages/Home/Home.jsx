import Time from "./Time";
import Weather from "./Weather";
import Calender from "./Calendar";
import "./CSS/Home.css";
import Container from "react-bootstrap/Container";

function Home() {
  return (
    <>
      
      <Container>
        <div className="timeWeatherContainer">
          <header className="timeWeatherContainer-header">
            <h1 className="timeWeatherContainer-location">Houston TX, US</h1>
            
          </header>
          <section className="infoContainer">
            <Time />
            <Weather />
            <Calender />
          </section>
          
        </div>
      </Container>

      <footer className="footer">
        © Jiahui Li 2026. All rights reserved.
      </footer>
    </>
  );
}

export default Home;