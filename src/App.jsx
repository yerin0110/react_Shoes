import { useState, useEffect } from "react";
import Shoes from './components/Shoes';
import './App.css';

import nike from './assets/nike.png'

function App(){
  const [currentView, setCurrentView]=useState('home');
  const [selectedShoes, setSelectShoes]=useState(null);

  const saveUserDB=localStorage.getItem('userDB');
  const initalUserDB=saveUserDB ? JSON.parse(saveUserDB) : [
    { id: 'admin', pw: '1234', name: '최고 관리자'},
    { id: 'donggu', pw: '1234', name: '동구'}
  ];
  const [userDB, setUserDB]=useState(initalUserDB);

  const saveShoes=localStorage.getItem('shoes');
  const initialShoes=saveShoes ? JSON.parse(saveShoes) : [
    {
      id: 1,
      name: "나이키 에어 포스 1'07",
      price: 149000,
      imgUrl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/cc540e66-3b4e-4e64-a537-cf089a7ca84e/AIR+FORCE+1+%2707.png'
    },
    {
      id: 2,
      name: '나이키 다운시프터 17',
      price: 99000,
      imgUrl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/c294c0bc-c631-485a-a7be-de8ff1fd9e62/W+NIKE+DOWNSHIFTER+14.png'
    },
    {
      id: 3,
      name: '나이키 이니시에이터',
      price: 109000,
      imgUrl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/3ea0dc7e-a2a4-48ad-a0f6-f3fde2ab1e49/NIKE+INITIATOR.png'
    },
    {
      id: 4,
      name: '에어 조던 1 로우',
      price: 149000,
      imgUrl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/be7a6be4-39e1-4bf7-b5dd-7c9a926cee11/WMNS+AIR+JORDAN+1+LOW.png'
    },
    {
      id: 5,
      name: '조던 트리너 LX',
      price: 159000,
      imgUrl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/1df415c6-02d2-49b4-ad76-25b0542ec505/WMNS+JORDAN+TRUNNER+LX.png'
    }
  ];
  const [shoes, setShoes]=useState(initialShoes);

  const saveLoginUser=localStorage.getItem('loggedInUser');
  const initialLoginUser=saveLoginUser ? JSON.parse(saveLoginUser) : null;
  const [loggedInUser, setLoggedInUser]=useState(initialLoginUser);

  useEffect(()=> {
    localStorage.setItem('userDB', JSON.stringify(userDB))
  }, [userDB]);

  useEffect(()=> {
    localStorage.setItem('shoes', JSON.stringify(shoes));
  }, [shoes]);

  useEffect(()=> {
    if(loggedInUser){
      ('loggedInUser', JSON.stringify(loggedInUser));
    }
    else{
      localStorage.removeItem('loggedInUser');
    }
  }, [loggedInUser]);

  const [inputId, setInputId]=useState('');
  const [inputPw, setInputPw]=useState('');
  const [inputName, setInputName]=useState('');

  const [newShoesName, setNewShoesName]=useState('');
  const [newShoesPrice, setNewShoesPrice]=useState('');
  const [newShoesImg, setNewShoesImg]=useState('');

  const handleSignup=()=>{
    if(!inputId || !inputPw || !inputName){
      return alert('정보를 모두 입력해주세요');
    }
    if(userDB.find((u)=> u.id === inputId)){
      return alert('이미 존재하는 아이디입니다');
    }

    setUserDB([...userDB, { id: inputId, pw: inputPw, name: inputName}]);
    alert('가입 완료! 로그인을 진행해주세요');

    setInputId('');
    setInputPw('');
    setInputName('');
    setCurrentView('login');
  };

  const handleLogin=()=>{
    const user=userDB.find((u)=> u.id===inputId && u.pw===inputPw);
    if(user){
      setLoggedInUser(user);
      setInputId('');
      setInputPw('');

      if(user.id==='admin'){
        setCurrentView('admin');
      }
      else{
        setCurrentView('home');
      }
    }
    else{
      alert('아이디 또는 비밀번호가 틀렸습니다');
    }
  };

  const handleRequireLogin=()=>{
    alert('회원특가를 보시려면 로그인이 필요합니다');
    setCurrentView('login');
  }

  const handleAppShoes=()=>{
    if(!newShoesName || !newShoesPrice){
      alert('상품명과 가격을 필수입니다')
    }

    const newShoes={
      id: Date.now(),
      name: newShoesName,
      price: Number(newShoesPrice),
      imgUrl: newShoesImg || 'https://gctc.co.kr/wp-content/uploads/dp/bd/imgs/s/lg_s16188202085298_%EC%9D%B4%EB%AF%B8%EC%A7%80%EC%A4%80%EB%B9%84%EC%A4%91.jpg'
    };

    setShoes([...shoes, newShoes]);
    alert('새 상품이 등록되었습니다');

    setNewShoesName('');
    setNewShoesPrice('');
    setNewShoesImg('');
  };

  const handleDeleteShoes=(targetId)=>{
    setShoes(shoes.filter((s)=> s.id !== targetId));
  };

  const openPopup=(shoes)=>{
    setSelectShoes(shoes);
  }

  const closePopup=()=>{
    setSelectShoes(null);
  };

  return(
    <div className="app_wrap">
      <div className="top_bar">
        {loggedInUser ?.id==='admin' && (
          <span className="nav_item admin_tag" onClick={()=> setCurrentView('admin')}>
            ⚙ 상품 관리
          </span>
        )}

        {loggedInUser ? (
          <span
            className="nav_item" onClick={()=> {setLoggedInUser(null); setCurrentView('home');}}
          >
            LOGOUT
          </span>
        ): (
          <span className="nav_item" onClick={()=> setCurrentView('login')}>
            LOGIN
          </span>
        )}
      </div>
      <header className="shoes_header">
        <h1 className="logo" onClick={()=> setCurrentView('home')}>
          {/* NIKE */}
          <img src={nike} alt="로고" />
        </h1>
        <div className="header_menu">
          <span className="menu_item" onClick={()=> setCurrentView('home')}>BEST ITEMS</span>
        </div>
      </header>

      <main className="main_content">
        {currentView==='home' && (
          <div className="home_content">
            <h2 className="title">BEST ITEMS</h2>
            <div className="shoes_content">
              {shoes.map((data)=>(
                <Shoes
                  key={data.id}
                  shoes={data}
                  isLoggedIn={loggedInUser !== null}
                  onRequireLogin={handleRequireLogin}
                  onOpenPopup={openPopup}
                />
              ))}
            </div>
          </div>
        )}

        {currentView==='login' && (
          <div className="auth_container">
            <h2 className="auth_title">MEMBER LOGIN</h2>
            <input type="text" className="auth_input"
              placeholder="ID"
              value={inputId}
              onChange={(e)=> setInputId(e.target.value)}
            />
            <input type="password" className="auth_input"
              placeholder="PASSWORD"
              value={inputPw}
              onChange={(e)=> setInputPw(e.target.value)}
            />
            <button className="auth_btn" onClick={handleLogin}>로그인</button>
            <button className="auth_btn white_btn" onClick={()=> setCurrentView('signup')}>회원가입</button>
          </div>
        )}

        {currentView==='signup' && (
          <div className="auth_container">
            <h2 className="auth_title">JOIN US</h2>
            <input type="text" className="auth_input"
              placeholder="ID"
              value={inputId}
              onChange={(e)=> setInputId(e.target.value)}
            />
            <input type="password" className="auth_input"
              placeholder="PASSWORD"
              value={inputPw}
              onChange={(e)=> setInputPw(e.target.value)}
            />
            <input type="text" className="auth_input"
              placeholder="NAME"
              value={inputName}
              onChange={(e)=> setInputName(e.target.value)}
            />
            <button className="auth_btn" onClick={handleLogin}>가입하기</button>
            <button className="auth_btn white_btn" onClick={()=> setCurrentView('login')}>취소</button>
          </div>
        )}

        {currentView === "admin" && loggedInUser?.id === "admin" && (
          <div className="admin_container">
            <h2 className="admin_title">관리자 대시보드</h2>
            <div className="admin_input">
              <h3>새 상품 등록하기</h3>
              <input type="text" 
                placeholder="상품명"
                value={newShoesName}
                onChange={(e)=> setNewShoesName(e.target.value)}
              />
              <input type="number" 
                placeholder="가격(원)"
                value={newShoesPrice}
                onChange={(e)=> setNewShoesPrice(e.target.value)}
              />
              <input type="text" 
                placeholder="이미지 URL 주소"
                value={newShoesImg}
                onChange={(e)=> setNewShoesImg(e.target.value)}
              />
              <button className="add_shoes_btn" onClick={handleAppShoes}>상품 등록</button>
            </div>

            <div className="admin_list">
              <h3>등록된 상품관리</h3>
              {shoes.map((shoes)=> (
                <div key={shoes.id} className="admin_list_item">
                  <img src={shoes.imgUrl} alt={shoes.name} />
                  <span>{shoes.name} ({shoes.price.toLocaleString()}원)</span>
                  <button onClick={()=> handleDeleteShoes(shoes.id)}>삭제</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {selectedShoes && (
        <div className="modal_overlay" onClick={closePopup}>
          <div className="modal_content" onClick={(e)=> e.stopPropagation()}>
            <button className="close_btn" onClick={closePopup}>X</button>
            <img
              src={selectedShoes.imgUrl}
              alt={selectedShoes.name}
              className="modal_img"
            />
            <div className="modal_info">
              <h2>{selectedShoes.name}</h2>
              {loggedInUser ? (
                <p className="modal_price sale">
                  할인가: {(selectedShoes.price*0.85).toLocaleString()}원
                </p>
              ):(
                <p className="modal_price">
                  정가: {selectedShoes.price.toLocaleString()}원
                </p>
              )}
              <button className="buy_final_btn">구매하기</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App;