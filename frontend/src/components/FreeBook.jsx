import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../assets/list.json"
import Cards from "./Cards";
const SlickSlider = Slider.default ? Slider.default : Slider;

function FreeBook(){
    const filterData=list.filter((data)=>data.category==="Free");
    console.log(filterData);

    var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

    return(
        <>
        <div className="max-container">
  
  <div className="header-text">
    <h2 className="title">Free Offered Courses</h2>
    <p className="subtitle">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium veritatis alias pariatur.
    </p>
  </div>
  
  <div>
    <SlickSlider {...settings}>
        {filterData.map((item)=>(
          <Cards item={item} key={item.id}/>
        ))}
      </SlickSlider>
      </div>
  </div>
  

        </>
    )
}

export default FreeBook;