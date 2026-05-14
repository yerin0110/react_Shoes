import { useState } from "react";
import './Shop.css';

function Shop({data}){
    const priceDisplay = data.price.toLocaleString();
    const salePrice = Math.floor(data.price * (1 - data.sale / 100));
    const salePriceDisplay = Number(salePrice).toLocaleString();

    return(
        <div className="shop_item">
            <div className="img_container">
                <img src={data.imgUrl} alt={data.name} />
                <div className="buy_now_btn">BUY NOW</div>
            </div>

            <div className="name">{data.name}</div>
            <div className="price">{priceDisplay}원</div>
            <div className="total_price">
                <div className="sale">{data.sale}%</div>
                <div className="sale_price">{salePriceDisplay}원</div>
            </div>
        </div>
    );
}

export default Shop;