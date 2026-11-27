import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import ExploreMenu from '../components/ExploreMenu'
import DisplayFood from '../components/DisplayFood'
import AppDownload from '../components/AppDownload'

const Home = () => {
  const [category,setCategory] = useState("All")
  const { hash } = useLocation()

  useEffect(() => {
    if (hash === '#appDownload') {
      document.getElementById('appDownload')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])
  useEffect(() => {
    if (hash === '#footer') {
      document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])
  useEffect(() => {
    if (hash === '#explore-menu') {
      document.getElementById('explore-menu')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <div>
      <Header/>
      <ExploreMenu category={category} setCategory={setCategory} />
      <DisplayFood category={category}/>
      <AppDownload/>
    </div>
  )
}

export default Home
