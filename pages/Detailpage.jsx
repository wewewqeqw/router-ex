import React from 'react'
import { useParams } from 'react-router'

const Detailpage = () => {
    const {id}=useParams()
  return (
    <div>Detailpage{id}의 페이지</div>
  )
}

export default Detailpage