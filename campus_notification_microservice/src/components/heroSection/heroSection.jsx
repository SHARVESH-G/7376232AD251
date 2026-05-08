import React from 'react'
import './heroSecctionStyles.css'
import CustomChip from '../chip/chip';

const HeroSection = () => {
  return (
    <div className='heroMain'>
        <h1 className="heroText">
          Campus Notification Microservice
        </h1>

        <div className='phrase'>
            <CustomChip
              text="Receive Real Time Campus Notifications"
              bg="#fff7ed"
              bColor="#f97316"
              textColor="#ea580c"
              padding="14px 24px"
              borderRadius="999px"
              borderWidth="1px"
              fontSize="16px"
            />
        </div>
    </div>
  )
}

export default HeroSection;