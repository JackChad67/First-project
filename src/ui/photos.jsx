import React from 'react'
import Normalcard from './component/Normalcard'

function Photos() {
  return (
    <div className="grid grid-cols-3 gap-5 p-10">
        <Normalcard
          lorem="hello world"
          img="https://i.pinimg.com/736x/fd/e4/7c/fde47c34266a34a1e830d4436d9f9460.jpg"
        />
        <Normalcard
          lorem="hello nigger"
          img="https://i.pinimg.com/736x/68/e5/7f/68e57f73a7cab4ffafd476722e77487b.jpg"
        />
        <Normalcard
          lorem="hello bro"
          img="https://i.pinimg.com/1200x/18/a5/21/18a5216969602c16bfb81f16dc9ea294.jpg"
        />
      </div>
  )
}

export default Photos


