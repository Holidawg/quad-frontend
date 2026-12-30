import { useState, useEffect } from 'react'
import './App.css'
import topMain from './assets/pictures/top-main.png'
import topZoom from './assets/pictures/top-zoom.png'
import topMeasure from './assets/pictures/top-measure.png'
import heart from './assets/icons/heart.svg'
import heartFilled from './assets/icons/heart-filled.svg'
import bag from './assets/icons/bag.svg'


// uses CSS classes, React states, JSX, semantic HTML, JSX and JavaScript 
// parts of the app (child components)

// NAVIGATION BAR

function SearchBar(){
  return(
    <form className="search-bar">
      <input type="search" placeholder="Search for anything..." />

      <button type ="submit">Search</button>
    </form>
  )
}

function NavBar() {
  return (
    <header className="navigation">
      <h1 className="logo">Quad</h1>

      <SearchBar/>
      
      <div className = "nav-icons"> 
          <img src={heart} alt="favs"/>
          <img src={bag} alt="Bag"/>
        </div>
    </header>


  )
}


// breadcrumbs, show the navigations
function Breadcrumbs(){
  return(
    <nav className="breadcrumbs">
      <p>Home / Clothing / Tops / Brandy Melville Amara Top</p>
    </nav>
  )
}
// Everything below this line is the product page, which is the main content of the app

// image gallery, container for images
function ImageGallery(){
  return(
    <section className="image-gallery">
      <div className="preview-images">
        <img src={topMain} alt="Brandy Melville Amara Top main"/>
        <img src={topZoom} alt="Brandy Melville Amara Top zoom"/>
        <img src={topMeasure} alt="Brandy Melville Amara Top measured"/>
      </div>
      <img className="main-image" src={topMain} alt="Brandy Melville Amara Top"/>
      
      
    </section>
  )
}



// sellerinfo
function SellerInfo(){
  return(
    <section className="seller-info">
      
      <div className = "userheader">
        <div className="user-details">
          <span className="profile-icon">👤</span>
          <p>Emilie Holiday</p>
        </div>

        <LikeButton/>
      </div>
     
      <p>Rating: 4.8/5</p>
    </section>
  )
}

// Product Details
function ProductDetails() {
  return (
    <section className="product-details">
      <h1>Brandy Melville Amara Top</h1>
      <h2>$25</h2>
      <p>Size S | Excellent condition</p>
    </section>
  )
}

// purchase actions: add to bag, inquire
function PurchaseActions(){
  return(
    <section className="purchase-actions">
      <button>Add to Bag</button>
      <button>Message Seller</button>
    </section>
  )
}



// like button (do later)
function LikeButton(){
  const [liked, setLiked] = useState(false)
  
  function handleClick(){
    setLiked(!liked)
  }

  return(
    <button className="likeButton" onClick={handleClick}>
      <img
        src={liked ? heartFilled: heart}
        alt={liked ? "Unlike": "Like"}
      />



    </button>
  )
}

// product page, container for product card
function ProductPage(){
  return(
    <section className="product-page">
      <ImageGallery/>
      <div className="product-info">
        <SellerInfo/>
        <ProductDetails/>
        <PurchaseActions/>
      </div>
    </section>
  )
}

function Disclaimer(){
  return(
    <section className="disclaimer">
      <p>Disclaimer: this is a demo and not connected to any backend yet. Searching is unavailable.</p>
    </section>
  )
}



function App(){ // the app, like main, it manages the state of the app
  return(
    <> {/* react fragment , also we are in jsx now */}
      <NavBar/>
      <Breadcrumbs/>
      <ProductPage/>
      <Disclaimer/>
    </>
  )
}

export default App // export the app so that it can be imported in main.jsx
