import './Shoes.css'

function Shoes({shoes, isLoggedIn, onRequireLogin, onOpenPopup}){
    const memberPrice=shoes.price*0.85;

    return(
        <div className="shoes_card">
            <div className="img_box" onClick={()=> onOpenPopup(shoes)}>
                <img src={shoes.imgUrl} alt={shoes.name} className='shoes_img' />
                <div className="hover_overlay">자세히 보기</div>
            </div>

            <div className="info_box">
                <div className="shoes_name">{shoes.name}</div>
                <div className="price_area">
                    {isLoggedIn ? (
                        <>
                            <span className="original_member_price">
                                {shoes.price.toLocaleString()}원
                            </span>
                            <span className="member_price">
                                <span className="sale_tag">15% 할인</span>
                                {memberPrice.toLocaleString()}원                            
                            </span>
                        </>
                    ):(
                        <>
                            <span className="original_price">
                                {shoes.price.toLocaleString()}원
                            </span>
                            <button className="secret_sale_btn" onClick={onRequireLogin}>
                                🔒 멤버쉽 가격
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Shoes;