import { useState } from "react";
import './BookCard.css';

function BookCard({data, onDelete, onUpdatePages, onUpdateReview}){
    // 수정모드 관리 상태
    const [isEditing, setIsEditing]=useState(false);
    const [tempReview, setTempReview]=useState(data.review);

    // 읽은 페이지 입력 상태
    const [addPagesInput, setAddPagesinput]=useState('');

    // 퍼센트 계산 (소수점 버림)
    const progressPercent=Math.floor((data.readPages/data.totalPages)*100);

    const handleSaveReview=()=>{
        onUpdatePages(data.id, tempReview);
        setIsEditing(false);
    }

    const handleAddPages=()=>{
        if(!addPagesInput) return;
        onUpdatePages(data.id, addPagesInput);
        setAddPagesinput('');
    }

    return(
        <div className="book_card">
            <img src={data.imgUrl} alt="책 표지" className="book_cover"/>

            <div className="book_info">
                <div className="title_area">
                    <h3>{data.title}</h3>
                    <button className="delete_btn" onClick={()=>onDelete(data.id)}>삭제</button>
                </div>

                {/* 진도율 */}
                <div className="progress_area">
                    <div className="progress_text">
                        <span>진도율: {progressPercent}%</span>
                        <span>{data.readPages}/{data.totalPages} 쪽</span>
                    </div>
                    {/* 진도율 바 */}
                    <div className="progress_bg">
                        {/* 진도율 색칠 */}
                        <div className="progress_fill" style={{width: `${progressPercent}%`}}></div>
                    </div>

                    {/* 다 읽지 않았을 경우 페이지 추가 창 보이기 */}
                    {data.readPages < data.totalPages && (
                        <div className="add_page_box">
                            <input type="number"
                                placeholder="오늘 읽은 쪽수"
                                value={addPagesInput}
                                onChange={(e)=>setAddPagesinput(e.target.value)}
                            />
                            <button onClick={handleAddPages}>추가</button>
                        </div>
                    )}
                </div>
            </div>

            {/* 독후감 수정 */}
            <div className="review_area">
                {isEditing ? (
                    <div className="edit_box">
                        <textarea value={tempReview}
                            onChange={(e)=>setTempReview(e.target.value)}
                            placeholder="어떤 내용이 인상깊었나요?"
                        />
                        <button className="save_btn" onClick={handleSaveReview}>저장</button>
                    </div>
                ):(
                    <div className="read_box">
                        <p className="review_text">
                            {data.review || '아직 작성된 독후감이 없습니다'}
                        </p>
                        <button className="edit_btn" onClick={()=>setIsEditing(true)}>독후감 쓰기</button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default BookCard;