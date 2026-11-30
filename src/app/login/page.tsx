import { FieldGroup,FieldLabel } from '@/components/ui/field'
import React from 'react'

const page = () => {
  return (
    <div className='h-dvh flex justify-center items-center'>
      <div className='rounded-2xl h-200 w-170 shadow-2xl bg-white'>
        <h2 className='text-2xl flex justify-center mt-10 font-semibold'>Log in to your account</h2>
        <FieldGroup className='ml-10 mt-20 '>
          <FieldLabel className='text-2xl'>Email</FieldLabel>
        </FieldGroup>
      </div>
    </div>
  )
}

export default page