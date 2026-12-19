import React from 'react'

const page = async ({params}:{params:Promise<{shopId:string}>}) => {
  const shopId = (await params).shopId;
    return (
    <div>page {shopId}</div>
  )
}

export default page