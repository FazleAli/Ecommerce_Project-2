import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import Bestseller from '../components/Bestseller'
import ExclusiveBanner from '../components/ExclusiveBanner'
import OurPolicy from '../components/OurPolicy'
import NewslatterBox from '../components/NewslatterBox'

const Home = () => {
  return (
    <>
      <Hero/>
    <div>
      <LatestCollection/>
      <Bestseller/>
      <ExclusiveBanner/>
      <OurPolicy/>
      <NewslatterBox/>
    </div>
    </>
  )
}

export default Home
