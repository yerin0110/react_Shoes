import { useState } from "react";
import './SportCenter.css';

function SportCenter({data, onDelete, isLoggedIn}){
    const [isEditing, setIsEditing]=useState(false);
    const [tempSport, setTempSport]=useState(data.sport);
    const [finalSport, setFinalSport]=useState(data.sport);

    const [tempPayDate, setTempPayDate] = useState(data.pay);
    const [finalPayDate, setFinalPayDate] = useState(data.pay); 

    const handleSave=()=>{
        setFinalSport(tempSport);
        setFinalPayDate(tempPayDate);
        setIsEditing(false);
    };

    return(
        <div className="member_card">
            <div className="member_contnet">
                {isEditing ? (
                    <>
                        <div className="info">
                            <p>이름:</p>
                            <span>{data.name}</span>
                        </div>
                        <div className="info edit_mode">
                            <p>종목:</p>
                            <select value={tempSport} onChange={(e) => setTempSport(e.target.value)}>
                                <option value="수영">수영</option>
                                <option value="휘트니스">휘트니스</option>
                                <option value="요가">요가</option>
                                <option value="테니스">테니스</option>
                                <option value="탁구">탁구</option>
                                <option value="배드민턴">배드민턴</option>
                            </select>
                        </div>
                        <div className="info">
                            <p>등록일:</p>
                            <span>{data.join}</span>
                        </div>
                        <div  className="info edit_mode">
                            <p>회비 납부일:</p>
                            <input 
                                type="text"
                                placeholder="예: 매월 몇일"
                                value={tempPayDate} 
                                onChange={(e) => setTempPayDate(e.target.value)} 
                            />
                        </div>
                        <button className="save_btn" onClick={handleSave}>완료</button>
                    </>
                ):(
                    <>
                        <div className="info">
                            <p>이름:</p>
                            <span>{data.name}</span>
                        </div>
                        <div className="info">
                            <p>종목:</p>
                            <span>{finalSport}</span>
                        </div>
                        <div className="info">
                            <p>등록일:</p>
                            <span>{data.join}</span>
                        </div>
                    </>
                )}
            </div>
            
            {isLoggedIn && !isEditing && (
                <>
                    <div className="info">
                        <p>회비 납부일:</p>
                        <span className="member_pay">{finalPayDate || '입력바람'}</span>
                    </div>
                    <div className="admin_actions">
                        <button className="edit_btn" onClick={()=> setIsEditing(true)}>수정</button>
                        <button className="delete_btn" onClick={()=> onDelete(data.id)}>삭제</button>
                    </div>
                </>
            )}
        </div>
    )
}

export default SportCenter;