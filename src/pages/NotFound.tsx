import React from 'react'
import Button from '../components/common/Button'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <main className="error-page">
      <h2>404</h2>
      <h3>Sorry! The Page Not Found ;(</h3>
      <p>Lorem ipsum dolor sit amet, consec tse tur adipiscing elit, sed do eiusmod
tempor incididunt ut labore</p>
      <Link to="/" ><Button><ArrowLeft/> Back to Home</Button></Link>
    </main>
  )
}

export default NotFound