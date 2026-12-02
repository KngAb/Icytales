import React from 'react'
import PageHeader from '../components/common/PageHeader';
import TeamMembers from '../components/Pages/Team/TeamMembers';

const Team= () => {
  return (
    <>
      <PageHeader title="Our Team" currentPage='Team'/>
      <TeamMembers />
    </>
  )
}

export default Team;