import React from 'react'
import PageHeader from '../components/common/PageHeader'
import Conditions from '../components/Pages/Terms/Conditions'

const Terms = () => {
  return (
    <main className="terms-page">
        <PageHeader title='Terms & Conditions' currentPage='Terms & Conditions' />
        <Conditions />
    </main>
  )
}

export default Terms