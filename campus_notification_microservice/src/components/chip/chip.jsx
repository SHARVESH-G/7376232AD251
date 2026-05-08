import './chipStyles.css'

const CustomChip= ({text , bg="None" , textColor="black" , padding="5px" ,borderRadius="45px", borderWidth="2px" , bColor="black" , fontSize="15px"}) =>{
    return(
        <div className='chipBox'>
            <h5 style={{border:`${borderWidth} solid ${bColor}` , padding:padding , borderRadius:borderRadius , background:bg , color:textColor , fontSize:fontSize}}>{text}</h5>
        </div>
    )
}

export default CustomChip;