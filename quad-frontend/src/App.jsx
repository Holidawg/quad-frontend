import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { getAllUsers } from './users'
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

function NavBar({ bagCount }) {
  return (
    <header className="navigation">
      <Link to="/" className="logo">Quad</Link>

      <SearchBar/>

      <Link to="/sellers">Sellers</Link>
      
      <div className = "nav-icons"> 
          <img src={heart} alt="favs"/>
          <div className="bag-icon">
            <img src={bag} alt="Bag"/>
            {bagCount > 0 && <span>{bagCount}</span>}
          </div>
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
function PurchaseActions({ onAddToBag }){
  return(
    <section className="purchase-actions">
      <button onClick={onAddToBag}>Add to Bag</button>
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
function ProductPage({ onAddToBag }){
  return(
    <section className="product-page">
      <ImageGallery/>
      <div className="product-info">
        <SellerInfo/>
        <ProductDetails/>
        <PurchaseActions onAddToBag={onAddToBag}/>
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

/* NEW PAGE: SELLERS */
function SellersPage(){
  // state variables

  const [users, setUsers] = useState([]) // empty array meant to store all students
  const [loading, setLoading] = useState(true) // boolean to track whether the request is running
  const [error, setError] = useState(("")) // store a message if something fails

  // fetch users from API
  useEffect(() => { //??????
    getAllUsers()
    .then(setUsers)
    .catch(() => setError("Unable to load sellers"))
    .finally(() => setLoading(false))
  }, [])
  // handle loading and errors
  if (loading)
  {
    return <p>Loading sellers...</p>
  }

  if (error){
    return <p>{error}</p>
  }

  if (users.length ==0){
    return <p>No sellers at the moment.</p>
  }
  return(
    <main>
      <h1>Sellers</h1>
      
      <section className="sellers-grid">
        {users.map(user => (
          <SellerCard key = {user.id} user={user}/>

        ))}

      </section>
    </main>
  )
}

function SellerCard({user}){
  return(
    <article className = "seller-card">
      <h2>
        {user.firstName} {user.lastName}
      </h2>

      <p> {user.major} </p>
      <p> Class of {user.graduationYear} </p>
      <p> {user.bio}</p>
    </article>
  )
}

function App(){ // the app, like main, it manages the state of the app
  
  // start with the saved count, or zero on the first visit.
  const [bagCount, setBagCount] = useState(() => {
    return Number(localStorage.getItem("bagCount")) || 0
  })

  function handleAddToBag(){
    setBagCount(bagCount + 1)
  }

  // save the count whenever it changes.
  useEffect(() => {
    localStorage.setItem("bagCount", bagCount)
  }, [bagCount])

  return(
    <> {/* react fragment , also we are in jsx now */}
      <NavBar bagCount={bagCount}/>

      <Routes>
        <Route 
          path="/"
          element={
            <>
              <Breadcrumbs/>
              <ProductPage onAddToBag={handleAddToBag}/>
              <Disclaimer/>
            </>
          }
        />

        <Route
          path="/sellers"
          element={<SellersPage/>}
        />
        </Routes>
      </>
  )
}

export default App // export the app so that it can be imported in main.jsx
