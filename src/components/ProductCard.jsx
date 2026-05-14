import './ProductCard.css';

function ProductCard({product, isLoggedIn, onRequireLogin, onOpenPopup}){
    const memberPrice=product.price*0.9;

    return(
        <div className="product_card">
            <div className="img_box" onClick={()=> onOpenPopup(product)}>
                <img src={product.imgUrl} alt={product.name} className='product_img'/>
                <div className="hover_overlay">자세히 보기</div>
            </div>

            <div className="info_box">
                <div className="product_name">{product.name}</div>
                <div className="price_area">
                    {isLoggedIn ? (
                        <>
                            <span className="original_price strike">
                                {product.price.toLocaleString()}원
                            </span>
                            <span className="member_price">
                                <span className="sale_tag">10%</span>
                                {memberPrice.toLocaleString()}원
                            </span>
                        </>
                    ):(
                        <>
                            <span className="original_price">
                                {product.price.toLocaleString()}원
                            </span>
                            <button className="secret_sale_btn" onClick={onRequireLogin}>
                                🔒 회원 특가 확인하기
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductCard;