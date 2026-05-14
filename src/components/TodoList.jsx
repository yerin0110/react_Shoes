import { useState } from "react";
import './TodoList.css';

function TodoList({data, onDelete, isLoggedIn}){
    const [isEditing, setIsEditing]=useState(false);
    const [tempText, setTempText]=useState(data.text);
    const [finalText, setFinalText]=useState(data.text);

    const handleSave=()=>{
        setFinalText(tempText);
        setIsEditing(false);
    };

    return(
        <div className="todo_item">
            <div className="todo_content">
                {isEditing ? (
                    <div className="edit_mode">
                        <input type="text"
                            value={tempText}
                            onChange={(e)=> setTempText(e.target.value)}
                        />
                        <button className="save_btn" onClick={handleSave}>완료</button>
                    </div>
                ):(
                    <span className="todo_text">{finalText}</span>
                )}
            </div>

            {isLoggedIn && !isEditing && (
                <div className="admin_actions">
                    <button className="edit_btn" onClick={()=> setIsEditing(true)}>수정</button>
                    <button className="delete_btn" onClick={()=> onDelete(data.id)}>삭제</button>
                </div>
            )}
        </div>
    )
}

export default TodoList;