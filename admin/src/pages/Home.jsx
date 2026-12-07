import React from 'react'
import SalsCard from '../components/SalsCard'
import SalsChart from '../components/SalsChart'
import RecentSalsCard from '../components/RecentSalsCard'
import WidgetsCard from '../components/WidgetsCard'

function Home() {
  return (
    <>
      <SalsCard/>
      <SalsChart/>
      <RecentSalsCard/>
      <WidgetsCard/>
    </>
  )
}

export default Home