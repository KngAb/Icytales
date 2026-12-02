import React from 'react'
import PageHeader from '../components/common/PageHeader'
import Policies from '../components/Pages/Policy/Policies'
import "../components/Pages/Policy/Policy.css"

const PrivacyPolicy = () => {
  return (
    <main className="privacy-page">
        <PageHeader title='Privacy Policy' currentPage='Privacy Policy' />
        <Policies />
    </main>
  )
}

export default PrivacyPolicy