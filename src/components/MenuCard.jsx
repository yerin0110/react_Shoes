import { useState } from "react";
import './MenuCard.css';

function MenuCard({data, onDelete, onUpdateNotice}){
    const [isEditing, setIsEditing]=useState(false);
    const [tempNotice, setTempNotice]=useState(data.notice);

    const handleSaveNotice=()=>{
        onUpdateNotice(data.id, tempNotice);
        setIsEditing(false);
    }

    return(
        <div className="menu_card">
            <img src={data.imgUrl} alt="상품 이미지" className="menu_cover"/>

            <div className="menu_info">
                <div className="name_area">
                    <h3>{data.name}</h3>
                    <button className="del_btn" onClick={()=>onDelete(data.id)}>삭제</button>
                </div>

                <div className="leftover_area">
                    <p>핵심 재료: <b>{data.ingredients}</b></p>
                    <div className="leftover_bg">
                        <div className="leftover_fill" style={{width: `${data.stockAmount}%`}}></div>
                    </div>
                    <span>현재 재고: {data.stockAmount}%</span>
                </div>

                <div className="notice_area">
                    <span>📝 특이사항 / 전달사항</span>
                    {isEditing?(
                        <div className="edit_box">
                            <textarea
                                value={tempNotice}
                                onChange={(e)=>setTempNotice(e.target.value)}
                                placeholder=" 특이사항 / 전달사항을 입력해주세요"
                            />
                            <button className="save_btn" onClick={handleSaveNotice}>저장</button>
                        </div>
                    ):(
                        <div className="notice_box">
                            <p className="notice_text">
                                {data.notice || '특이사항 / 전달사항 없음'}
                            </p>
                            <button className="edit_btn" onClick={()=>setIsEditing(true)}>수정</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MenuCard;