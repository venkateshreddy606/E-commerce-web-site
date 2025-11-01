import React from 'react'
import './DescriptionBox.css'



const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">
                Description
            </div>
            <div className='descriptionbox-nav-box fade'>
                Reviews(122)
            </div>

        </div>
        <div className="descriptionbox-description">
            <p>An e-commerce website is an online platform that facilitate
                buying and selling of products or services over the internet
                serves as a virtual marketplace where businesses and individual 
                showcase their products,interact with customers, and conduct
                transctions without the need for a physical presence .e-commerce 
                websites have gained immense popularity due to their convenion
                accessibility,and the global jreach they offer.
            </p>
            <p>
                E-commerce websites typically display products or services 
                a detailed description ,immages,prices,and any available various like
                (eg, sizes,colors). Each product uasually has its own dedication
                with relevant information
            </p>
        </div>
    </div>
  )
}

export default DescriptionBox