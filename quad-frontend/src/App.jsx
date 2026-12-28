import { useState, useEffect } from 'react'
import './App.css'
import topMain from './assets/pictures/top-main.png'
import topZoom from './assets/pictures/top-zoom.png'
import topMeasure from './assets/pictures/top-measure.png'

// uses CSS classes, React states, JSX, semantic HTML, JSX and JavaScript 
// parts of the app (child components)

// NAVIGATION BAR
function NavBar() {
  return (
    <header className="navigation">
      <h1 className="logo">Quad</h1>
    </header>
  )
}

// breadcrumbs, show the navigations
function Breadcrumbs(){
  return(
    <nav className="breadcrumbs">
      <a href="#">Home</a> &gt; <a href="#">Clothing</a> &gt; <a href="#">Tops</a> &gt; <span>Brandy Melville Amara Top</span>
    </nav>
  )
}
// Everything below this line is the product page, which is the main content of the app

// image gallery, container for images
function ImageGallery(){
  return(
    <section className="image-gallery">
      <img src={topMain} alt="Brandy Melville Amara Top"/>
      <img src={topZoom} alt="Brandy Melville Amara Top"/>
      <img src={topMeasure} alt="Brandy Melville Amara Top"/>
    </section>
  )
}



// sellerinfo
function SellerInfo(){
  return(
    <section className="seller-info">
      <p>Emilie Holiday</p>
      <p>Location: Evanston, IL</p>
      <p>Rating: 4.8/5</p>
    </section>
  )
}

// purchase actions: add to bag, inquire
function PurchaseActions(){
  return(
    <section className="purchase-actions">
      <button>Add to Bag</button>
      <button>Chat with Seller</button>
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

// like button (do later)
function LikeButton(){
  const [liked, setLiked] = useState(false)
  
  function handleClick(){
    setLiked(!liked)
  }
}

// product page, container for product card
function ProductPage(){
  return(
    <section className="product-page">
      <ImageGallery/>
      <SellerInfo/>
      <ProductDetails/>
      <PurchaseActions/>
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
