function Banner(){
    return(
        <>
        <header className="banner">
  <div className="banner-container">
    
    {/* TEXT SECTION */}
    <div className="banner-content">
      <h1>Hello! welcome here to learn <span className="highlight">something new everyday!!!</span></h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit ullam in iste sed ipsum quibusdam officia aut alias similique? 
        Earum iste eum inventore unde asperiores perferendis nulla ipsa veritatis ut?
      </p>
      <div className="input-content">
        <input type="email" placeholder="enter your email to login" className="email-input"/>
      </div>
      <button className="button-2">Secondary</button>
    </div>

    {/* IMAGE SECTION */}
    <div className="banner-image">
      <img src="./images/Banner.png" alt="Banner" />
    </div>

  </div>
</header>
        </>
    )
}

export default Banner;