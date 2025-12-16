import React, {lazy, Suspense} from 'react'

const Home = lazy(() => import('./Home'))
const About = lazy(() => import('./About'))
import Products from './Products'
import Product from './Product'
import Error from './Error'
import {BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom'

const App = () => {
    return (
        <Router> 
            <Link to="/home">Home</Link>{" "}
            <Link to="/about">About</Link> {" "}
            <Link to="/products">Products</Link> {" "}
            <Link to="/product">Product</Link> {' '}

            <Routes>
                <Route path="/home" element={<Suspense fallback={<p>Loading..</p>}> <Home /> </Suspense>} />
                <Route path="/about" element={<Suspense fallback={<p>Loadin..</p>}> <About/> </Suspense>} />
                <Route path="/products" element={<Products/>} />
                <Route path="/product/:pid" element={<Product />} />
                <Route path="/*" element={<Error />} />
                
            </Routes>
        </Router>
    )
}

export default App 