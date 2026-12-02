import React from 'react'
import "./PageHeader.css";
import {Link} from "react-router-dom";
import type { ReactNode } from 'react';

interface PageHeaderProps{
  title:string;
  currentPage: ReactNode;
}

const PageHeader = ({title, currentPage}: PageHeaderProps) => {
  return (
    <section className="page-header">
      <div className="page-header-content">
        <h1>{title}</h1>
        <div className="breadcrumb">
          <Link to="/" >Home</Link> 
          <span>/</span>
          <span className="breadcrumb-current">
            {currentPage}
          </span>
        </div>
      </div>
    </section>
  )
}

export default PageHeader