import { useState } from "react";
import './Manager.css';

function Manager({data, onDelete, onUpdateAmount, onUpdateNotice}){
    const [isEditing, setIsEditing]=useState(false);
    const [tempNotice, setTempNotice]=useState(data.notice);

    const [addAmountInput, setaddAmountInput]=useState('');

    const leftoverPercent = Math.floor(((data.stockAmount - data.sellAmount) / data.stockAmount) * 100);
    const leftoverAmount = Math.floor(data.stockAmount - data.sellAmount);

    const handleSaveNotice=()=>{
        onUpdateNotice(data.id, tempNotice);
        setIsEditing(false);
    }

    const handleAddAmount=()=>{
        if(!addAmountInput)return;
        onUpdateAmount(data.id, addAmountInput);
        setaddAmountInput('');
    }

    return(
        <div className="product_card">
            <div className="product_info">
                <div className="name_area">
                    <h3>{data.name}</h3>
                    <button className="del_btn" onClick={()=>onDelete(data.id)}>삭제</button>
                </div>

                <div className="notice_area">
                    {isEditing ? (
                        <div className="edit_box">
                            <textarea 
                                value={tempNotice} 
                                onChange={(e) => setTempNotice(e.target.value)} 
                                placeholder="전달사항을 입력해주세요"
                            />
                            <button className="save_btn" onClick={handleSaveNotice}>저장</button>
                        </div>
                    ) : (
                        <div className="notice_box">
                            <p className="notice_text">
                                {data.notice || '전달사항 없음'}
                            </p>
                            <button className="edit_btn" onClick={() => setIsEditing(true)}>전달사항 쓰기</button>
                        </div>
                    )}
                </div>

                <div className="leftover_area">
                    <div className="leftover_bar">
                        <div className="leftover_bg">
                            <div className="leftover_fill" style={{ width: `${leftoverPercent}%` }}></div>
                        </div>
                        <span>{leftoverAmount} / {data.stockAmount}</span>
                    </div>

                    <div className="sell_area">
                        <input 
                            type="number" 
                            placeholder="오늘 판매 수량" 
                            value={addAmountInput} 
                            onChange={(e) => setaddAmountInput(e.target.value)} 
                        />
                        <button onClick={handleAddAmount}>판매</button>
                    </div>
                </div>
            </div>
            
            <img src={data.imgUrl} alt="상품 이미지" className="product_cover" />

        </div>
    )
}

export default Manager;