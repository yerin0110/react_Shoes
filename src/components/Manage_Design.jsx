import { useState } from "react";
import './Manage_Design.css';

function Manage_Design({data, onUpdatePrice, onUpdateSale, onUpdateNotice}){
    const [isPriceEditing, setIsPriceEditing]=useState(false);
    const [tempPrice, setTempPrice]=useState(data.price);
    
    const [isSaleEditing, setIsSaleEditing]=useState(false);
    const [tempSale, setTempSale]=useState(data.sale);

    const [isNoticeEditing, setIsNoticeEditing]=useState(false);
    const [tempNotice, setTempNotice]=useState(data.notice);

    const salePrice = Math.floor(data.price * (1 - data.sale / 100));
    const salePriceDisplay = salePrice.toLocaleString();
    
    const handleSavePrice=()=>{
        onUpdatePrice(data.id, tempPrice);
        setIsPriceEditing(false);
    }

    const handleSaveSale=()=>{
        onUpdateSale(data.id, tempSale);
        setIsSaleEditing(false);
    }

    const handleSaveNotice=()=>{
        onUpdateNotice(data.id, tempNotice);
        setIsNoticeEditing(false);
    }

    return(
        <div className="product_card">
            <img src={data.imgUrl} alt="상품 이미지" className="product_cover" />

            <div className="product_info">
                <h3>{data.name}</h3>

                <div className="notice_area">
                    {isNoticeEditing ? (
                        <div className="edit_box">
                            <textarea 
                                value={tempNotice} 
                                onChange={(e) => setTempNotice(e.target.value)} 
                                placeholder="상품소개를 입력해주세요"
                            />
                            <button className="save_btn" onClick={handleSaveNotice}>저장</button>
                        </div>
                    ) : (
                        <div className="notice_box">
                            <p className="notice_text">
                                {data.notice || ''}
                            </p>
                            <button className="edit_btn" onClick={() => setIsNoticeEditing(true)}>수정</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Manage_Design;