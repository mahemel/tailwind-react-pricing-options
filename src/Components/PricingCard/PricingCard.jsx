import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingCard = ({pricing}) => {

    const {name, price, description, features} = pricing;
    
    return (
        <div className='border bg-amber-100 rounded-xl flex flex-col pb-3'>
            
            <div className='p-4'>
                <h1 className="text-2xl">{name}</h1>
                <h4 className="text-3xl">${price} / Month</h4>
            </div>

            <div className='bg-amber-400 rounded-xl p-4 flex-1'>
                <p>{description}</p>
                {/* <ul className='flex justify-center flex-col items-center'> */}
                <ul>
                    {
                        features.map((feature, index) => <li className='flex items-center gap-2 mt-1' key={index}><CircleCheckBig></CircleCheckBig>{feature}</li>)
                    }
                </ul>
            </div>

            <button className="btn w-full mt-3">Subscribe</button>
        </div>
    );
};

export default PricingCard;