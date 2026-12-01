import React from 'react'
import {Link, useParams} from 'react-router-dom'
const CompanyDetail = () => {
 const {id}= useParams()
  return (
    <div>
      <h2>{id}번의 회사페이지</h2>
      <Link to='/company'>회사페이지로 돌아가기</Link>
    </div>
  )
}

export default CompanyDetail