import React from 'react'
import { Link,useParams } from 'react-router-dom'

const AboutDetail = () => {
    const {id}= useParams()
    const num = Number(id)
    console.log(typeof num);
    const ids = [1,2,3]
    if(!ids.includes(num)){
        return(
            <div>
                <h2>없는 소개입니다.</h2>
                <Link to='/about'>소개로 돌아가기</Link>
            </div>
        )
    }
    
  return (
    <div>
        <h2>{id}번의 페이지</h2>
        <Link to='/about'>소개로 돌아가기</Link>
    </div>
  )
}

export default AboutDetail